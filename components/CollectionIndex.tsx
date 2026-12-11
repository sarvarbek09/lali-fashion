'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import TLink from './TLink';
import { reduced } from './Shell';
import { COLLECTIONS, img } from '@/lib/data';

// Index of collections set in large type. On a fine pointer, a WebGL plane follows the cursor showing the
// hovered collection; it bends and splits its colour with the cursor's velocity, and crossfades between covers.
const vert = `uniform vec2 uVel;varying vec2 vUv;
void main(){vUv=uv;vec3 p=position;
  float k=sin(uv.y*3.14159)*sin(uv.x*3.14159);
  p.x+=uVel.x*k*.14;p.y-=uVel.y*k*.14;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const frag = `uniform sampler2D uA,uB;uniform float uMix,uAlpha;uniform vec2 uVel;varying vec2 vUv;
void main(){vec2 o=uVel*.02;
  vec3 a=vec3(texture2D(uA,vUv+o).r,texture2D(uA,vUv).g,texture2D(uA,vUv-o).b);
  vec3 b=vec3(texture2D(uB,vUv+o).r,texture2D(uB,vUv).g,texture2D(uB,vUv-o).b);
  float w=smoothstep(uMix-.25,uMix+.25,vUv.y+(1.-vUv.x)*.2);
  gl_FragColor=vec4(mix(a,b,w),uAlpha);
  #include <colorspace_fragment>
}`;

export default function CollectionIndex({ compact = false }: { compact?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<{ show: (i: number) => void; hide: () => void } | null>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (reduced() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.domElement.className = 'ci-canvas';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    document.body.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const cam = new THREE.OrthographicCamera(0, 1, 0, 1, -10, 10);
    const loader = new THREE.TextureLoader();
    const tex = COLLECTIONS.map((c) => {
      const t = loader.load(img(c.cover));
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    });
    const u = { uA: { value: tex[0] }, uB: { value: tex[0] }, uMix: { value: 1.3 }, uAlpha: { value: 0 }, uVel: { value: new THREE.Vector2() } };
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 24, 24), new THREE.ShaderMaterial({ uniforms: u, vertexShader: vert, fragmentShader: frag, transparent: true, side: THREE.DoubleSide }));
    const PW = 300, PH = 400;
    mesh.scale.set(PW, -PH, 1);
    scene.add(mesh);

    let W = 0, H = 0, mx = 0, my = 0, px = 0, py = 0, alpha = 0, want = 0, raf = 0, cur = 0;
    const size = () => {
      W = innerWidth; H = innerHeight;
      renderer.setSize(W, H);
      cam.right = W; cam.bottom = H; cam.updateProjectionMatrix();
    };
    size();
    const loop = () => {
      const vx = (mx - px) * 0.12, vy = (my - py) * 0.12;
      px += vx; py += vy;
      alpha += (want - alpha) * 0.12;
      u.uVel.value.set(THREE.MathUtils.clamp(vx / 60, -1, 1), THREE.MathUtils.clamp(vy / 60, -1, 1));
      u.uAlpha.value = alpha;
      u.uMix.value = Math.min(1.3, u.uMix.value + 0.045);
      mesh.position.set(px + PW / 2 + 32, py, 0);
      renderer.render(scene, cam);
      raf = alpha < 0.005 && want === 0 ? 0 : requestAnimationFrame(loop);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
    addEventListener('pointermove', move);
    addEventListener('resize', size);
    api.current = {
      show: (i) => {
        if (i !== cur) { u.uB.value = u.uA.value; u.uA.value = tex[i]; u.uMix.value = -0.3; cur = i; }
        if (alpha < 0.05) { px = mx; py = my; }
        want = 1; kick();
      },
      hide: () => { want = 0; kick(); },
    };
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', move); removeEventListener('resize', size);
      tex.forEach((t) => t.dispose()); renderer.dispose(); renderer.domElement.remove();
      api.current = null;
    };
  }, []);

  return (
    <div className={compact ? 'ci compact' : 'ci'} ref={host} onPointerLeave={() => { setActive(-1); api.current?.hide(); }}>
      <ol className="ci-list">
        {COLLECTIONS.map((c, i) => (
          <li key={c.slug} className={active === -1 ? '' : active === i ? 'on' : 'off'}>
            <TLink
              href={`/collections/${c.slug}/`}
              data-cursor="Open"
              onPointerEnter={() => { setActive(i); api.current?.show(i); }}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(-1)}
            >
              <span className="ci-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="ci-title">{c.title}</span>
              <span className="ci-meta">{c.season}<br />{c.place}</span>
              <img className="ci-thumb" src={img(c.cover)} alt="" loading="lazy" />
            </TLink>
          </li>
        ))}
      </ol>
    </div>
  );
}
