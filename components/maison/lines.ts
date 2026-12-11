// Gold line-work derived from the photograph itself (Sobel on luminance), dissolving into the photo as k goes 0 -> 1.
// Draws on demand only (no RAF loop), so it costs nothing when the section is offscreen.
const VS = `attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;
const FS = `precision mediump float;uniform sampler2D t;uniform vec2 px;uniform float k;varying vec2 v;
float l(vec2 o){return dot(texture2D(t,v+o*px).rgb,vec3(.299,.587,.114));}
void main(){
  float a=l(vec2(-1,-1)),b=l(vec2(0,-1)),c=l(vec2(1,-1)),d=l(vec2(-1,0)),f=l(vec2(1,0)),g=l(vec2(-1,1)),h=l(vec2(0,1)),i=l(vec2(1,1));
  float gx=c+2.*f+i-a-2.*d-g, gy=g+2.*h+i-a-2.*b-c;
  float e=smoothstep(.10,.42,length(vec2(gx,gy)));
  vec3 paper=vec3(.941,.910,.863), gold=vec3(.60,.44,.20);
  vec3 photo=texture2D(t,v).rgb;
  float r=clamp(k*1.8-.8+e*.8,0.,1.);
  gl_FragColor=vec4(mix(mix(paper,gold,e),photo,smoothstep(0.,1.,r)),1.);
}`;

export async function mountLines(canvas: HTMLCanvasElement, src: string) {
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const img = new Image();
  img.src = src;
  await img.decode();

  const sh = (type: number, code: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, code);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  // NPOT texture in WebGL1: clamp, no mipmaps
  for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, val);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);

  const uK = gl.getUniformLocation(prog, 'k');
  const uPx = gl.getUniformLocation(prog, 'px');
  let last = 0;

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, matchMedia('(pointer: coarse)').matches ? 1.5 : 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    // sample ~1.2 css px apart so line weight stays constant across DPRs
    gl.uniform2f(uPx, 1.2 / canvas.clientWidth, 1.2 / canvas.clientHeight);
    draw(last);
  };
  const draw = (k: number) => {
    last = k;
    gl.uniform1f(uK, k);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();
  return { draw, destroy: () => { ro.disconnect(); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
}
