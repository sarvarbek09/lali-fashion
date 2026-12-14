'use client';

import { useEffect, useRef, useState } from 'react';
import { hdSrc } from '@/lib/media';

/*
 * Interactive 3D Zardozi Silk & Gold Cloth Canvas + Jeweller's Loupe:
 * Renders the couture garment photograph onto a subdivided 3D silk plane in WebGL.
 * - Sweeping the pointer creates tactile silk ripples and moves a studio spotlight across the fabric.
 * - Custom GLSL fragment shader detects warm Bukhara gold embroidery highlights and gives them anisotropic metallic sheen.
 * - Layered with the 2.8x jeweller's loupe so visitors experience both living silk drape and macro gold-thread stitches.
 * - Graceful fallback to the clean HD photograph under reduced motion or no WebGL.
 */

const VERT = /* glsl */ `
  uniform float uTime, uAmp;
  uniform vec2 uMouse;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 p = position;
    // Gentle vertical silk breath
    float breath = sin(uv.y * 5.0 + uTime * 0.9) * 0.018 + cos(uv.x * 4.0 + uTime * 0.7) * 0.014;
    // Tactile ripple under pointer
    float dist = distance(uv, uMouse);
    float ripple = sin(dist * 24.0 - uTime * 5.5) * exp(-dist * 4.5) * 0.055 * uAmp;
    p.z += breath + ripple;
    vWave = breath + ripple;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;
  uniform sampler2D uTex;
  uniform vec2 uMouse;
  uniform float uTime, uAmp;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vec2 uv = vUv;
    // Subtle fabric normal perturbation from wave
    vec2 distort = vec2(vWave * 0.14, vWave * 0.18);
    vec3 col = texture2D(uTex, uv + distort).rgb;

    // Studio spotlight following pointer
    float d = distance(uv, uMouse);
    float spot = exp(-d * d * 5.5);

    // Detect warm Bukhara gold thread (high red+green, lower blue) for realistic metallic specular sheen
    float warmth = max(0.0, (col.r * 0.55 + col.g * 0.45) - col.b * 0.85);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    float goldMask = smoothstep(0.16, 0.42, warmth) * smoothstep(0.28, 0.72, luma);

    // Anisotropic silk + metallic gold glint
    float sheen = spot * (0.14 + goldMask * 0.52) * (0.6 + 0.4 * uAmp);
    col += vec3(0.95, 0.84, 0.58) * sheen;

    // Subtle fabric fold shading
    col *= 0.9 + vWave * 1.4;
    // Soft museum vignette
    float vig = smoothstep(0.95, 0.35, distance(uv, vec2(0.5)));
    col *= mix(0.76, 1.0, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function SilkAtelier({ code, alt, hint }: { code: string; alt: string; hint: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const glHostRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const [glLive, setGlLive] = useState(false);

  const src = hdSrc(code, 1440);

  // 1. WebGL 3D Silk & Gold Sheen Canvas
  useEffect(() => {
    const frame = frameRef.current;
    const host = glHostRef.current;
    if (!frame || !host || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let dead = false;
    let teardown = () => {};

    (async () => {
      const THREE = await import('three');
      if (dead) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(28, 1440 / 1799, 0.1, 20);
      camera.position.z = 3.2;

      const loader = new THREE.TextureLoader();
      const tex = loader.load(src, () => { if (!dead) setGlLive(true); });
      tex.colorSpace = THREE.SRGBColorSpace;

      const u = {
        uTex: { value: tex },
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.55, 0.5) },
        uAmp: { value: 0.35 },
      };

      const geo = new THREE.PlaneGeometry(1.56, 1.95, 56, 56);
      const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: u });
      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);

      const resize = () => {
        const w = frame.clientWidth, h = frame.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(frame);

      let tx = 0.55, ty = 0.5, inside = false, visible = false, raf = 0;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(frame);

      const onMove = (e: PointerEvent) => {
        const r = frame.getBoundingClientRect();
        tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        ty = 1 - Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        inside = true;
      };
      const onLeave = () => { inside = false; };
      frame.addEventListener('pointermove', onMove, { passive: true });
      frame.addEventListener('pointerleave', onLeave);

      const clock = new THREE.Clock();
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const t = clock.getElapsedTime();
        u.uTime.value = t;
        if (!inside) {
          tx = 0.52 + Math.sin(t * 0.55) * 0.16;
          ty = 0.5 + Math.cos(t * 0.42) * 0.16;
        }
        u.uMouse.value.x += (tx - u.uMouse.value.x) * 0.08;
        u.uMouse.value.y += (ty - u.uMouse.value.y) * 0.08;
        u.uAmp.value += ((inside ? 1.0 : 0.35) - u.uAmp.value) * 0.06;

        // Subtle 3D tilt following cursor
        mesh.rotation.y += ((u.uMouse.value.x - 0.5) * 0.12 - mesh.rotation.y) * 0.06;
        mesh.rotation.x += (-(u.uMouse.value.y - 0.5) * 0.1 - mesh.rotation.x) * 0.06;

        renderer.render(scene, camera);
      };
      tick();

      teardown = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        frame.removeEventListener('pointermove', onMove);
        frame.removeEventListener('pointerleave', onLeave);
        tex.dispose();
        geo.dispose();
        mat.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch(() => {});

    return () => { dead = true; teardown(); };
  }, [src]);

  // 2. Jeweller's 2.8x Loupe synced with the same pointer
  useEffect(() => {
    const f = frameRef.current, l = lensRef.current;
    if (!f || !l) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const Z = 2.8;
    let tx = 0.55, ty = 0.5, x = tx, y = ty, user = 0, raf = 0, visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(f);
    const move = (e: PointerEvent) => {
      const r = f.getBoundingClientRect();
      tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      user = performance.now();
    };
    f.addEventListener('pointermove', move, { passive: true });
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      if (t - user > 2600 && !reduced) {
        tx = 0.55 + Math.sin(t / 2400) * 0.16;
        ty = 0.52 + Math.sin(t / 1800) * 0.18;
      }
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      const w = f.clientWidth, h = f.clientHeight, s = l.clientWidth;
      l.style.transform = `translate3d(${x * w - s / 2}px, ${y * h - s / 2}px, 0)`;
      l.style.backgroundSize = `${w * Z}px ${h * Z}px`;
      l.style.backgroundPosition = `${-(x * w * Z - s / 2)}px ${-(y * h * Z - s / 2)}px`;
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); f.removeEventListener('pointermove', move); };
  }, []);

  return (
    <figure className="lp">
      <div ref={frameRef} className="lp-frame" data-cursor="none" data-gl={glLive ? '' : undefined}>
        <img src={src} alt={alt} width={1440} height={1799} loading="lazy" className="lp-fallback" />
        <div ref={glHostRef} className="lp-gl" aria-hidden="true" />
        <div ref={lensRef} className="lp-lens" style={{ backgroundImage: `url(${src})` }} aria-hidden="true" />
      </div>
      <figcaption className="lp-hint">{hint}</figcaption>
    </figure>
  );
}
