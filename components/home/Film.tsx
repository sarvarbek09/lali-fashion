'use client';

import { useEffect, useRef, useState } from 'react';

/*
 * The house's photographs, full screen, one after another as the reader scrolls: a film cut by hand. Each change is a
 * dye bleed shaped by a real Margilan adras photograph (its light and dark become the edge of the cut, the way abr
 * colour bleeds along the warp), with a thin gold line where the two pictures meet. The pictures breathe in slowly.
 * Captions are real text over the film. Without WebGL the frames are plain full-bleed photographs stacked in a column.
 */

export type FilmFrame = { src: string; alt: string; k: string; t?: string; cap?: string };

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const FRAG = /* glsl */ `
  precision highp float;
  uniform sampler2D uA, uB, uDisp;
  uniform vec2 uRes, uMouse;
  uniform float uT, uAspA, uAspB, uZoom;
  varying vec2 vUv;
  vec2 cover(vec2 uv, float ta, float zoom) {
    float ba = uRes.x / uRes.y;
    vec2 s = ba > ta ? vec2(1.0, ta / ba) : vec2(ba / ta, 1.0);
    // portraits on a wide screen: keep the upper part, where the face and the collar are
    return (uv - 0.5) * s / zoom + vec2(0.5, 0.5 + (1.0 - s.y) * 0.38);
  }
  void main() {
    vec2 uv = vUv + (uMouse - 0.5) * 0.012;
    float d = texture2D(uDisp, vUv * vec2(1.6, 1.0)).r;
    float val = d * 0.55 + (1.0 - vUv.y) * 0.45;
    float edge = uT * 1.3 - val;
    float mask = smoothstep(0.0, 0.1, edge);
    vec2 push = vec2(0.0, (d - 0.5) * 0.06);
    vec3 a = texture2D(uA, cover(uv + push * mask, uAspA, uZoom + uT * 0.06)).rgb;
    vec3 b = texture2D(uB, cover(uv - push * (1.0 - mask), uAspB, 1.08 - uT * 0.06)).rgb;
    vec3 col = mix(a, b, mask);
    float line = smoothstep(0.03, 0.0, abs(edge - 0.05)) * step(0.002, uT) * step(uT, 0.998);
    col += vec3(0.95, 0.78, 0.45) * line * 0.55;
    // shade the foot and the left of the frame so the caption reads
    col *= mix(0.42, 1.0, smoothstep(0.0, 0.5, vUv.y));
    col *= mix(0.7, 1.0, smoothstep(0.0, 0.45, vUv.x));
    gl_FragColor = vec4(col, 1.0);
  }
`;

const pad = (n: number) => String(n).padStart(2, '0');

export function Film({ frames, disp, label }: { frames: FilmFrame[]; disp: string; label: string }) {
  const section = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [gl, setGl] = useState(false);

  useEffect(() => {
    const sec = section.current, el = host.current;
    if (!sec || !el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let dead = false;
    let teardown = () => {};
    (async () => {
      const THREE = await import('three');
      if (dead) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try { renderer = new THREE.WebGLRenderer({ antialias: false }); } catch { return; }
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      el.appendChild(renderer.domElement);
      const loader = new THREE.TextureLoader();
      const asp: number[] = frames.map(() => 0.8);
      const tex = frames.map((f, i) => {
        const t = loader.load(f.src, (x) => { const im = x.image as HTMLImageElement; asp[i] = im.naturalWidth / im.naturalHeight; });
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
      });
      const dtex = loader.load(disp);
      dtex.wrapS = dtex.wrapT = THREE.RepeatWrapping;
      const u = {
        uA: { value: tex[0] }, uB: { value: tex[1] ?? tex[0] }, uDisp: { value: dtex }, uRes: { value: new THREE.Vector2(1, 1) },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) }, uT: { value: 0 }, uAspA: { value: 0.8 }, uAspB: { value: 0.8 }, uZoom: { value: 1 },
      };
      const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: u });
      const scene = new THREE.Scene();
      const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
      scene.add(quad);
      const cam = new THREE.Camera();
      const size = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h, false); u.uRes.value.set(w, h); };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(el);
      setGl(true);

      let visible = false, raf = 0, mx = 0.5, my = 0.5, cur = 0, last = -1;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(sec);
      const move = (e: PointerEvent) => { mx = e.clientX / innerWidth; my = 1 - e.clientY / innerHeight; };
      addEventListener('pointermove', move, { passive: true });
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const r = sec.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
        cur += (p - cur) * 0.1;
        const f = cur * (frames.length - 1);
        const i = Math.min(frames.length - 2, Math.floor(f));
        // hold each picture a while, cut in the middle of the stretch
        const raw = f - i;
        const t = Math.min(1, Math.max(0, (raw - 0.3) / 0.4));
        u.uA.value = tex[i]; u.uB.value = tex[i + 1];
        u.uAspA.value = asp[i]; u.uAspB.value = asp[i + 1];
        u.uT.value = t * t * (3 - 2 * t);
        u.uZoom.value = 1.0 + (1 - raw) * 0.02;
        u.uMouse.value.x += (mx - u.uMouse.value.x) * 0.05;
        u.uMouse.value.y += (my - u.uMouse.value.y) * 0.05;
        const now = Math.round(f);
        if (now !== last) { last = now; setActive(now); }
        renderer.render(scene, cam);
      };
      tick();
      teardown = () => {
        cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', move);
        tex.forEach((t) => t.dispose()); dtex.dispose(); mat.dispose(); quad.geometry.dispose(); renderer.dispose(); renderer.domElement.remove();
      };
    })().catch(() => {});
    return () => { dead = true; teardown(); };
  }, [frames, disp]);

  return (
    <section ref={section} className="fm" data-tone="dark" data-gl={gl ? '' : undefined} aria-label={label} style={{ ['--n' as string]: frames.length }}>
      <div className="fm-stage">
        <div ref={host} className="fm-gl" aria-hidden="true" />
        <ol className="fm-frames">
          {frames.map((f, i) => (
            <li key={f.src} className="fm-frame" data-on={i === active ? '' : undefined}>
              <img className="fm-img" src={f.src} alt={f.alt} loading={i === 0 ? 'eager' : 'lazy'} />
              <div className="fm-cap">
                <p className="fm-k"><span>{pad(i + 1)} / {pad(frames.length)}</span> {f.k}</p>
                {f.t && <p className="fm-t">{f.t}</p>}
                {f.cap && <p className="fm-c">{f.cap}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
