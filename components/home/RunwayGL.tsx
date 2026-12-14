'use client';

import { useEffect, useRef } from 'react';

/*
 * The opening runway: the house's looks hung on a slowly turning ring of silk, in a dark hall with gold dust.
 * Each photograph is a plane bent onto the ring in the vertex shader; scroll turns the ring, speed ripples the silk and
 * splits the colour, the pointer tilts the camera, a drag spins it. The look facing the viewer is reported to the
 * overlay (name, number) and opens on click.
 * Rendering stops when the hall is off screen. Without WebGL the overlay keeps its still fallback.
 */

type Props = {
  srcs: string[];
  /** 0..1 progress of the hero's scroll stage, read every frame */
  progress: () => number;
  onProgress: (loaded: number) => void;
  onActive: (i: number) => void;
  onOpen: (i: number) => void;
  onFail: () => void;
  /** resolves when the preloader has lifted: the looks then rise into place */
  opened: Promise<void>;
};

const VERT = /* glsl */ `
  uniform float uAngle, uRot, uR, uTime, uVel, uReveal, uRefl, uH;
  varying vec2 vUv;
  varying float vFront;
  void main() {
    vUv = uv;
    float theta = uAngle + uRot + position.x / uR;
    vec3 p = vec3(sin(theta) * uR, position.y, cos(theta) * uR);
    // silk: a slow breath, and a ripple that grows with the ring's speed
    p.y += sin(theta * 2.0 + uTime * 0.5) * 0.12;
    float ripple = sin(position.y * 2.2 - uTime * 3.0 + theta * 4.0);
    p += normalize(vec3(sin(theta), 0.0, cos(theta))) * ripple * uVel * 0.35;
    // rise into place on opening
    float r = 1.0 - uReveal;
    p.y -= r * r * 7.0;
    p.xz *= 1.0 + r * 0.6;
    // the polished floor of the runway: the same ring, mirrored under it
    if (uRefl > 0.5) p.y = -uH - 0.3 - p.y;
    vFront = cos(theta);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const FRAG = /* glsl */ `
  uniform sampler2D uTex;
  uniform float uVel, uTime, uReveal, uRefl, uLoaded;
  varying vec2 vUv;
  varying float vFront;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec2 uv = vUv;
    if (!gl_FrontFacing) uv.x = 1.0 - uv.x;
    // curtain: the photograph is drawn upward on opening
    if (uv.y > uReveal * 1.15) discard;
    float shift = uVel * 0.035 + 0.0015;
    vec3 col;
    col.r = texture2D(uTex, uv + vec2(shift, 0.0)).r;
    col.g = texture2D(uTex, uv).g;
    col.b = texture2D(uTex, uv - vec2(shift, 0.0)).b;
    // until the photograph arrives the panel is velvet, with a soft sheen moving across it
    vec3 wait = vec3(0.24, 0.06, 0.08) * (0.7 + 0.3 * sin(uv.y * 6.0 - uTime * 2.0 + uv.x * 3.0));
    col = mix(wait, col, uLoaded);
    // the far side of the ring falls into velvet shadow, tinted with the house red
    float front = smoothstep(-0.85, 0.3, vFront);
    vec3 velvet = vec3(dot(col, vec3(0.3, 0.59, 0.11))) * vec3(0.62, 0.12, 0.14);
    col = mix(velvet * 0.8, col, front);
    if (!gl_FrontFacing) col *= 0.35;
    // a thin ivory edge where the curtain meets the image
    float edge = smoothstep(0.012, 0.0, abs(uv.y - uReveal * 1.15 + 0.006)) * (1.0 - step(1.0, uReveal));
    col += vec3(0.94, 0.91, 0.86) * edge;
    col += (hash(uv * 900.0 + uTime) - 0.5) * 0.045;
    float a = 1.0;
    if (uRefl > 0.5) { a = pow(1.0 - uv.y, 3.0) * 0.32 * front; col *= vec3(1.0, 0.82, 0.8); }
    gl_FragColor = vec4(col, a);
  }
`;

const DUST_VERT = /* glsl */ `
  uniform float uTime, uPx;
  attribute float aSeed;
  varying float vA;
  void main() {
    vec3 p = position;
    p.y = mod(p.y + uTime * (0.08 + aSeed * 0.12) + 6.0, 12.0) - 6.0;
    p.x += sin(uTime * 0.3 + aSeed * 20.0) * 0.3;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uPx * (1.0 + aSeed * 2.5) * (10.0 / -mv.z);
    vA = 0.35 + 0.65 * sin(uTime * (0.6 + aSeed) + aSeed * 40.0) * 0.5 + 0.25;
  }
`;
const DUST_FRAG = /* glsl */ `
  varying float vA;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d) * vA;
    gl_FragColor = vec4(0.86, 0.68, 0.38, a * 0.8);
  }
`;

export default function RunwayGL({ srcs, progress, onProgress, onActive, onOpen, onFail, opened }: Props) {
  const host = useRef<HTMLDivElement>(null);
  // the latest callbacks without re-running the scene
  const cb = useRef({ progress, onProgress, onActive, onOpen });
  useEffect(() => { cb.current = { progress, onProgress, onActive, onOpen }; });

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let dead = false;
    let teardown = () => {};

    (async () => {
      const THREE = await import('three');
      if (dead) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      } catch {
        onFail();
        return;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      const ring = new THREE.Group();
      ring.rotation.set(0.1, 0, -0.07);
      scene.add(ring);

      const N = srcs.length;
      const W = 2.15;
      const H = W * 1.25;
      const R = (N * (W + 0.22)) / (Math.PI * 2);
      const geo = new THREE.PlaneGeometry(W, H, 48, 8);
      const shared = { uRot: { value: 0 }, uTime: { value: 0 }, uVel: { value: 0 }, uR: { value: R }, uH: { value: H } };
      const loader = new THREE.TextureLoader();
      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      let loaded = 0;
      const mirrors: InstanceType<typeof THREE.ShaderMaterial>[] = [];
      const ready = new Float32Array(srcs.length);
      const mats = srcs.map((src, i) => {
        const done = () => { loaded++; cb.current.onProgress(Math.min(1, loaded / Math.min(N, 8))); }; // the rest fade in from velvet
        const tex = loader.load(src, () => { done(); ready[i] = 1; }, undefined, done);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        const mat = new THREE.ShaderMaterial({
          vertexShader: VERT,
          fragmentShader: FRAG,
          side: THREE.DoubleSide,
          uniforms: { ...shared, uTex: { value: tex }, uAngle: { value: (i / N) * Math.PI * 2 }, uReveal: { value: 0 }, uRefl: { value: 0 }, uLoaded: { value: 0 } },
        });
        ring.add(new THREE.Mesh(geo, mat));
        const refl = mat.clone();
        refl.uniforms = { ...shared, uTex: mat.uniforms.uTex, uAngle: mat.uniforms.uAngle, uReveal: mat.uniforms.uReveal, uLoaded: mat.uniforms.uLoaded, uRefl: { value: 1 } };
        refl.transparent = true;
        refl.depthWrite = false;
        ring.add(new THREE.Mesh(geo, refl));
        mirrors.push(refl);
        return mat;
      });

      // gold dust: zardozi thread caught in the light
      const COUNT = matchMedia('(max-width: 700px)').matches ? 260 : 700;
      const pos = new Float32Array(COUNT * 3);
      const seed = new Float32Array(COUNT);
      for (let i = 0; i < COUNT; i++) {
        const a = Math.random() * Math.PI * 2;
        const rr = R * (0.4 + Math.random() * 1.6);
        pos.set([Math.sin(a) * rr, Math.random() * 12 - 6, Math.cos(a) * rr], i * 3);
        seed[i] = Math.random();
      }
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
      const dustMat = new THREE.ShaderMaterial({
        vertexShader: DUST_VERT,
        fragmentShader: DUST_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: shared.uTime, uPx: { value: 2.2 * dpr } },
      });
      scene.add(new THREE.Points(dustGeo, dustMat));

      // size
      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // keep the ring's width in frame on tall phones
        camera.fov = w / h < 0.8 ? 46 : 32;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      // input
      const mouse = { x: 0, y: 0 };
      let drag = 0, dragVel = 0, down = false, lastX = 0, moved = 0;
      const onMove = (e: PointerEvent) => {
        mouse.x = (e.clientX / innerWidth) * 2 - 1;
        mouse.y = (e.clientY / innerHeight) * 2 - 1;
        if (down) {
          const dx = e.clientX - lastX;
          lastX = e.clientX;
          moved += Math.abs(dx);
          dragVel = dx * 0.006;
          drag += dragVel;
        }
      };
      const onDown = (e: PointerEvent) => { down = true; lastX = e.clientX; moved = 0; el.setPointerCapture(e.pointerId); el.dataset.dragging = ''; };
      const onUp = (e: PointerEvent) => {
        if (!down) return;
        down = false;
        delete el.dataset.dragging;
        if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
        if (moved < 6) cb.current.onOpen(active);
      };
      window.addEventListener('pointermove', onMove, { passive: true });
      el.addEventListener('pointerdown', onDown);
      window.addEventListener('pointerup', onUp);

      // run only while visible
      let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: '100px' });
      io.observe(el);

      // opening: the looks rise in one after another
      opened.then(() => {
        const t0 = performance.now();
        const step = () => {
          if (dead) return;
          const t = (performance.now() - t0) / 1000;
          let done = true;
          mats.forEach((m, i) => {
            // the front of the ring first, then outward on both sides
            const k = Math.min(i, N - i);
            const v = Math.min(1, Math.max(0, (t - k * 0.07) / 1.4));
            m.uniforms.uReveal.value = 1 - Math.pow(1 - v, 4);
            if (v < 1) done = false;
          });
          if (!done) requestAnimationFrame(step);
        };
        step();
      });

      let rot = 0, prevRot = 0, vel = 0, idle = 0, active = -1, raf = 0, last = performance.now();
      const clock = new THREE.Clock();
      const frame = () => {
        raf = requestAnimationFrame(frame);
        const now = performance.now();
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!visible) return;
        const t = clock.getElapsedTime();
        const p = cb.current.progress();
        if (!down) { dragVel *= 0.94; drag += dragVel; }
        idle += dt * 0.06;
        const target = -p * Math.PI * 1.6 - drag - idle;
        rot += (target - rot) * 0.08;
        vel += ((rot - prevRot) * 9 - vel) * 0.12;
        prevRot = rot;
        shared.uRot.value = rot;
        shared.uTime.value = t;
        shared.uVel.value = Math.max(-1.2, Math.min(1.2, vel));
        mats.forEach((m, k) => { const u = m.uniforms.uLoaded; u.value += (ready[k] - u.value) * 0.06; });

        // camera: pointer tilt, and a slow push into the ring as the stage scrolls away
        const push = p * p;
        // seen from a little above, so the ring reads as a ring: the far side shows over the front row
        camera.position.x += (mouse.x * 1.2 - camera.position.x) * 0.04;
        camera.position.y += (-mouse.y * 0.8 + 1.9 - push * 2.2 - camera.position.y) * 0.04;
        camera.position.z = R + 10.5 - push * 7.5;
        camera.lookAt(0, -0.9 - push * 0.3, 0);

        // the look nearest the front
        const a = ((-rot % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const i = Math.round((a / (Math.PI * 2)) * N) % N;
        if (i !== active) { active = i; cb.current.onActive(i); }

        renderer.render(scene, camera);
      };
      frame();

      teardown = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        el.removeEventListener('pointerdown', onDown);
        mats.forEach((m) => { m.uniforms.uTex.value.dispose(); m.dispose(); });
        mirrors.forEach((m) => m.dispose());
        geo.dispose();
        dustGeo.dispose();
        dustMat.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch(() => onFail());

    return () => { dead = true; teardown(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={host} className="rw-gl" data-cursor="drag" />;
}
