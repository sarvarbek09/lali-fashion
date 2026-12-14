'use client';

import { useEffect, useRef } from 'react';

/*
 * A word stitched out of gold thread: thousands of points sampled from the word, drifting in from a loose cloud and
 * settling into the letters like couched zardozi. The pointer pushes the gold aside and it springs back.
 *  - progress(): 0..1 how much of the word is laid (default: lays itself when it comes into view)
 *  - explode(): 0..1 the stitches burst outward (the preloader lifting)
 * Without WebGL or with reduced motion the word stays as plain text (the canvas is decorative; the text is the label).
 */

const VERT = /* glsl */ `
  attribute vec3 aTarget;
  attribute vec3 aStart;
  attribute float aSeed;
  uniform float uProgress, uExplode, uTime, uSize, uForce, uRad;
  uniform vec2 uMouse;
  varying float vTw;
  varying float vK;
  void main() {
    float k = clamp(uProgress * 1.35 - aSeed * 0.35, 0.0, 1.0);
    k = k * k * (3.0 - 2.0 * k);
    vec3 drift = vec3(sin(uTime * 0.6 + aSeed * 31.0), cos(uTime * 0.5 + aSeed * 17.0), 0.0) * 18.0 * (1.0 - k);
    vec3 p = mix(aStart + drift, aTarget, k);
    // a breath along the thread once it is laid
    p.xy += vec2(sin(uTime * 1.3 + aTarget.y * 0.05), cos(uTime * 1.1 + aTarget.x * 0.04)) * 0.6 * k;
    // the pointer pushes the gold aside
    vec2 d = p.xy - uMouse;
    float r = length(d);
    p.xy += normalize(d + 1e-4) * uForce * exp(-(r * r) / (uRad * uRad)) * uRad * 0.6;
    // burst
    p.xy += (aStart.xy - aTarget.xy) * uExplode * 1.6 + vec2(0.0, 220.0) * uExplode * aSeed;
    vK = k;
    vTw = 0.55 + 0.45 * sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 60.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uSize * (0.55 + aSeed * 0.9) * (1.0 + uExplode * 1.5);
  }
`;

const FRAG = /* glsl */ `
  uniform float uExplode, uAlpha;
  varying float vTw;
  varying float vK;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.05, d);
    vec3 lo = vec3(0.55, 0.38, 0.16), hi = vec3(1.0, 0.88, 0.6);
    vec3 col = mix(lo, hi, vTw);
    gl_FragColor = vec4(col * (1.0 + vK * 0.4), a * (0.25 + 0.75 * vK) * (1.0 - uExplode) * uAlpha);
  }
`;

type Props = {
  text: string;
  className?: string;
  progress?: () => number;
  explode?: () => number;
  /** fraction of the box height the letters fill */
  fill?: number;
  density?: number;
};

export function ZarText({ text, className, progress, explode, fill = 0.78, density = 1 }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const cb = useRef({ progress, explode });
  useEffect(() => { cb.current = { progress, explode }; });

  useEffect(() => {
    const el = host.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let dead = false;
    let teardown = () => {};

    (async () => {
      const [THREE] = await Promise.all([import('three'), document.fonts?.ready]);
      if (dead) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try { renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true }); } catch { return; }
      const dpr = Math.min(devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setClearColor(0x000000, 0);
      el.appendChild(renderer.domElement);
      el.classList.add('zar-live');

      const scene = new THREE.Scene();
      const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);
      const geo = new THREE.BufferGeometry();
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: {
          uProgress: { value: 0 }, uExplode: { value: 0 }, uTime: { value: 0 }, uSize: { value: 2 }, uForce: { value: 0 },
          uRad: { value: 90 }, uMouse: { value: new THREE.Vector2(1e5, 1e5) }, uAlpha: { value: 1 },
        },
      });
      const pts = new THREE.Points(geo, mat);
      scene.add(pts);

      const family = getComputedStyle(document.documentElement).getPropertyValue('--display').trim() || 'serif';
      let W = 0, H = 0;
      const build = () => {
        W = el.clientWidth; H = el.clientHeight;
        if (!W || !H) return;
        renderer.setSize(W, H, false);
        cam.left = -W / 2; cam.right = W / 2; cam.top = H / 2; cam.bottom = -H / 2; cam.updateProjectionMatrix();
        // draw the word, then read its pixels back as stitches
        const c = document.createElement('canvas');
        c.width = W; c.height = H;
        const x = c.getContext('2d', { willReadFrequently: true })!;
        let size = H * fill;
        x.font = `500 ${size}px ${family}`;
        const tw = x.measureText(text).width;
        if (tw > W * 0.94) { size *= (W * 0.94) / tw; x.font = `500 ${size}px ${family}`; }
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        x.fillStyle = '#fff';
        x.fillText(text, W / 2, H / 2 + size * 0.04);
        const data = x.getImageData(0, 0, W, H).data;
        const area = W * H;
        const step = Math.max(2, Math.round(Math.sqrt(area / (34000 * density))));
        const tgt: number[] = [], st: number[] = [], sd: number[] = [];
        for (let yy = 0; yy < H; yy += step) {
          for (let xx = 0; xx < W; xx += step) {
            if (data[(yy * W + xx) * 4 + 3] < 128) continue;
            const jx = xx + (Math.random() - 0.5) * step, jy = yy + (Math.random() - 0.5) * step;
            tgt.push(jx - W / 2, H / 2 - jy, 0);
            const a = Math.random() * Math.PI * 2, rr = Math.max(W, H) * (0.35 + Math.random() * 0.6);
            st.push(Math.cos(a) * rr, Math.sin(a) * rr * 0.6, 0);
            sd.push(Math.random());
          }
        }
        geo.setAttribute('position', new THREE.Float32BufferAttribute(tgt, 3));
        geo.setAttribute('aTarget', new THREE.Float32BufferAttribute(tgt, 3));
        geo.setAttribute('aStart', new THREE.Float32BufferAttribute(st, 3));
        geo.setAttribute('aSeed', new THREE.Float32BufferAttribute(sd, 1));
        geo.computeBoundingSphere();
        mat.uniforms.uSize.value = Math.max(2.4, step * 1.25) * dpr;
        mat.uniforms.uRad.value = Math.max(60, H * 0.22);
      };
      build();
      const ro = new ResizeObserver(() => build());
      ro.observe(el);

      let visible = false, seenAt = -1, mx = 1e5, my = 1e5, force = 0, raf = 0;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && seenAt < 0) seenAt = performance.now(); });
      io.observe(el);
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        mx = e.clientX - r.left - r.width / 2;
        my = r.height / 2 - (e.clientY - r.top);
      };
      addEventListener('pointermove', move, { passive: true });

      const clock = new THREE.Clock();
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const u = mat.uniforms;
        u.uTime.value = clock.getElapsedTime();
        const auto = seenAt < 0 ? 0 : Math.min(1, (performance.now() - seenAt) / 2600);
        const p = cb.current.progress ? cb.current.progress() : auto;
        u.uProgress.value += (p - u.uProgress.value) * 0.08;
        u.uExplode.value = cb.current.explode ? cb.current.explode() : 0;
        const inside = Math.abs(mx) < W / 2 && Math.abs(my) < H / 2;
        force += ((inside ? 1 : 0) - force) * 0.08;
        u.uForce.value = force;
        u.uMouse.value.set(mx, my);
        renderer.render(scene, cam);
      };
      tick();

      teardown = () => {
        cancelAnimationFrame(raf);
        ro.disconnect(); io.disconnect();
        removeEventListener('pointermove', move);
        geo.dispose(); mat.dispose(); renderer.dispose(); renderer.domElement.remove();
        el.classList.remove('zar-live');
      };
    })().catch(() => {});

    return () => { dead = true; teardown(); };
  }, [text, fill, density]);

  return (
    <div ref={host} className={`zar ${className ?? ''}`}>
      <span className="zar-text">{text}</span>
    </div>
  );
}
