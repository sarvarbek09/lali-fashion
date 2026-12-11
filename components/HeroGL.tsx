'use client';

import { useEffect, useRef, useState } from 'react';
import { reduced } from './Shell';

// Zardozi hero: each photograph is first laid as diagonal gold satin stitches, then resolves.
// Between slides the photo un-resolves into thread, the stitches are re-laid in a wave, and the next photo resolves.
// The pointer lifts the thread back up under it, lit like metal.
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;
uniform sampler2D uA,uB;uniform vec2 uRes,uSA,uSB,uMouse,uLight;uniform float uWave,uResolve,uOn,uDpr,uLay,uFocus;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 cov(vec2 uv,vec2 box,vec2 im){float rb=box.x/box.y,ri=im.x/im.y;vec2 s=rb>ri?vec2(1.,ri/rb):vec2(rb/ri,1.);return uv*s+(1.-s)*vec2(.5,uFocus);}
vec3 A(vec2 q,vec2 R){return texture2D(uA,cov(q/R,R,uSA)).rgb;}
vec3 B(vec2 q,vec2 R){return texture2D(uB,cov(q/R,R,uSB)).rgb;}
void main(){
  vec2 R=uRes/uDpr;vec2 q=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr;
  const float P=4.5,L=19.;
  mat2 rot=mat2(.7071,.7071,-.7071,.7071);
  vec2 r=rot*q;float row=floor(r.y/P),fy=fract(r.y/P);
  float sh=h21(vec2(row,7.))+row*.37;float sx=r.x/L+sh,col=floor(sx),fx=fract(sx);
  vec2 c=vec2((col+.5-sh)*L,(row+.5)*P)*rot;c=clamp(c,vec2(1.),R-1.);
  float id=h21(vec2(col,row));
  float diag=q.x/R.x*.6+(1.-q.y/R.y)*.4;
  float sw=smoothstep(0.,.12,uWave*1.5-diag*.9-id*.25);           // which photo this stitch carries
  vec3 base=mix(A(c,R),B(c,R),sw);
  vec3 img=mix(A(q,R),B(q,R),sw);
  float t=fy*2.-1.;float e=smoothstep(0.,.1,fx)*smoothstep(1.,.9,fx);
  vec3 nr=normalize(vec3(.22*sin(r.x*.9-r.y*1.7),t,sqrt(max(0.,1.-t*t))+.15));
  vec3 n=vec3(nr.xy*rot,nr.z);
  vec3 Ld=normalize(vec3(uLight-q,170.));
  float dif=max(dot(n,Ld),0.),spe=pow(max(dot(n,normalize(Ld+vec3(0.,0.,1.))),0.),46.);
  float cover=smoothstep(0.,.2,fy)*smoothstep(1.,.8,fy)*e;
  float lum=dot(base,vec3(.299,.587,.114));
  vec3 thr=mix(base,vec3(.86,.68,.38)*(.35+lum),.28);
  vec3 st=mix(base*.22,thr*(.3+.9*dif)+spe*vec3(1.,.85,.55)*.85,cover);
  float lay=smoothstep(0.,.08,uLay*2.6-diag-id*.3);
  st=mix(vec3(.059,.043,.039),st,lay);
  float m=clamp((uResolve-.4)*2.6-id*.5,0.,1.);
  float lens=1.-smoothstep(20.,130.,length(q-uMouse));
  m*=1.-lens*uOn*.75;
  vec3 col3=mix(st,img,m);
  col3+=spe*lens*uOn*vec3(1.,.82,.5)*.25*cover;
  gl_FragColor=vec4(col3,1.);
}`;

export type Slide = { src: string; focus: number; title: string; sub: string; href: string };

export default function HeroGL({ slides, onIndex }: { slides: Slide[]; onIndex?: (i: number) => void }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const canvas = cv.current!, host = wrap.current!;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return setFallback(true);
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
      return s;
    };
    const prog = gl.createProgram()!;
    try {
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
    } catch (err) {
      console.warn(err);
      return setFallback(true);
    }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U: Record<string, WebGLUniformLocation | null> = {};
    'uA uB uRes uSA uSB uMouse uLight uWave uResolve uOn uDpr uLay uFocus'.split(' ').forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));
    const texA = gl.createTexture(), texB = gl.createTexture();
    const put = (t: WebGLTexture | null, unit: number, im: HTMLImageElement) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
      [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR));
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      gl.uniform2f(unit ? U.uSB : U.uSA, im.naturalWidth, im.naturalHeight);
    };

    const still = reduced();
    let W = 0, H = 0, raf = 0, alive = true, visible = true;
    let lay = still ? 1 : 0, resolve = still ? 1 : 0, wave = 0, on = 0, target = 0;
    let mx = -999, my = -999, sx = -999, sy = -999, hasPointer = false;
    let cur = 0, phase: 'intro' | 'hold' | 'unresolve' | 'wave' | 'resolve' = 'intro', t0 = 0;
    const imgs: HTMLImageElement[] = [];
    const load = (i: number) =>
      (imgs[i] ??= Object.assign(new Image(), { decoding: 'async', src: slides[i].src })).decode().then(() => imgs[i]);

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      W = host.clientWidth; H = host.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(U.uRes, canvas.width, canvas.height);
      gl.uniform1f(U.uDpr, dpr);
      gl.uniform1f(U.uFocus, W / H > 1 ? 0.28 : 0.2);
    };
    const frame = (now: number) => {
      if (!alive) return;
      if (!t0) t0 = now;
      const e = (now - t0) / 1000;
      if (!still) {
        if (phase === 'intro') { lay = Math.min(1, e / 1.6); resolve = Math.min(1, e / 2.8); if (e > 2.8) { phase = 'hold'; t0 = now; } }
        else if (phase === 'hold' && e > 5.5 && slides.length > 1) {
          phase = 'unresolve'; t0 = now;
          load((cur + 1) % slides.length).then((im) => put(texB, 1, im));
        } else if (phase === 'unresolve') { resolve = Math.max(0, 1 - e / 0.9); if (e > 0.9 && imgs[(cur + 1) % slides.length]?.complete) { phase = 'wave'; t0 = now; } }
        else if (phase === 'wave') {
          wave = Math.min(1, e / 1.3);
          if (e > 1.3) {
            cur = (cur + 1) % slides.length;
            put(texA, 0, imgs[cur]); wave = 0; phase = 'resolve'; t0 = now;
            setIdx(cur); onIndex?.(cur);
          }
        } else if (phase === 'resolve') { resolve = Math.min(1, e / 1.2); if (e > 1.2) { phase = 'hold'; t0 = now; } }
      }
      on += (target - on) * 0.1; sx += (mx - sx) * 0.2; sy += (my - sy) * 0.2;
      gl.uniform1f(U.uLay, lay); gl.uniform1f(U.uResolve, resolve); gl.uniform1f(U.uWave, wave); gl.uniform1f(U.uOn, on);
      gl.uniform2f(U.uMouse, sx, sy);
      gl.uniform2f(U.uLight, hasPointer ? sx : W * (0.15 + 0.7 * ((Math.sin(now / 2400) + 1) / 2)), hasPointer ? sy : H * 0.3);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => { if (!raf && visible && alive) raf = requestAnimationFrame(frame); };

    gl.uniform1i(U.uA, 0); gl.uniform1i(U.uB, 1);
    load(0).then((im) => {
      if (!alive) return;
      put(texA, 0, im); put(texB, 1, im);
      if (gl.getError()) return setFallback(true);
      size(); kick();
    }).catch(() => setFallback(true));

    const move = (e: PointerEvent) => {
      const b = host.getBoundingClientRect();
      mx = e.clientX - b.left; my = e.clientY - b.top;
      if (!hasPointer) { sx = mx; sy = my; hasPointer = true; }
      target = e.pointerType === 'mouse' ? 1 : 0;
    };
    const leave = () => (target = 0);
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    addEventListener('resize', size);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; kick(); });
    io.observe(host);
    const vis = () => kick();
    document.addEventListener('visibilitychange', vis);
    return () => {
      alive = false; cancelAnimationFrame(raf); io.disconnect();
      host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave);
      removeEventListener('resize', size); document.removeEventListener('visibilitychange', vis);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [slides, onIndex]);

  return (
    <div className="hero-gl" ref={wrap} data-cursor="Thread">
      {fallback ? <img className="hero-still" src={slides[idx].src} alt="" /> : <canvas ref={cv} aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">{slides[idx].title}</span>
    </div>
  );
}
