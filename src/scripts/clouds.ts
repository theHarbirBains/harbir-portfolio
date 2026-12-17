// The opening page's sunset, alive: its sea of cloud rolls slowly through the valleys and the
// wisps in its sky drift, while the mountains, the sun and the rocks in front hold still.
//
// A small shader draws the picture over itself. Where the flow map says there's cloud (its red is
// the sky's, its green the valleys' fog, made from the picture by its brightness), the picture
// slides along a slowly turning current: two copies half a cycle apart, each fading out before it
// starts again, so it flows for ever without stretching (a flow map). A copy only counts as far
// as where it was taken from is cloud too, so no ridge is ever dragged into the fog. Light shifts
// through the fog as it goes.
//
// Every frame is worked out from the time alone. It's drawn about 30 times a second while the
// picture can be seen; without WebGL, or under Reduce Motion, the picture stays as it is.

import { prefersReducedMotion } from './frame';

const VERT = `
attribute vec2 a;
varying vec2 vUv;
void main() {
  vUv = vec2(a.x * 0.5 + 0.5, 0.5 - a.y * 0.5);
  gl_Position = vec4(a, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uImg;
uniform sampler2D uFlow;
uniform vec4 uCover;
uniform float uTime;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * noise(p);
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return s;
}

void main() {
  // Where on the picture this is, as the page lays it out (covering, at its focus).
  vec2 uv = uCover.zw + vUv * uCover.xy;
  vec3 base = texture2D(uImg, uv).rgb;
  vec2 m = texture2D(uFlow, uv).rg;
  float cloud = max(m.r, m.g);
  if (cloud < 0.004) {
    gl_FragColor = vec4(base, 1.0);
    return;
  }
  float t = uTime;

  // The current: the fog rolls right, turning and billowing as it goes; the sky drifts right, slower.
  vec2 swirl = vec2(
    fbm(uv * vec2(2.6, 5.5) + vec2(t * 0.018, 0.0)),
    fbm(uv * vec2(2.6, 5.5) + vec2(5.2, t * 0.022))
  ) - 0.47;
  vec2 fogFlow = vec2(0.046, -0.003) + swirl * vec2(0.05, 0.024);
  vec2 skyFlow = vec2(0.024, 0.002) + swirl * vec2(0.01, 0.004);
  vec2 flow = (m.g * fogFlow + m.r * skyFlow) / max(cloud, 0.001);

  // Two copies half a cycle apart, each sliding along it and fading out before it starts again;
  // each patch of cloud on its own beat, so the whole never pulses together.
  float beat = fbm(uv * vec2(3.0, 5.0) + 9.1) * 2.0;
  float p0 = fract(t / 11.0 + beat);
  float p1 = fract(t / 11.0 + beat + 0.5);
  float w = abs(0.5 - p0) * 2.0;
  vec2 a0 = uv - flow * p0;
  vec2 a1 = uv - flow * p1;
  vec3 c0 = texture2D(uImg, a0).rgb;
  vec3 c1 = texture2D(uImg, a1).rgb;
  vec2 m0 = texture2D(uFlow, a0).rg;
  vec2 m1 = texture2D(uFlow, a1).rg;
  vec3 moved = mix(c0, c1, w);
  float from = mix(max(m0.r, m0.g), max(m1.r, m1.g), w);
  vec3 col = mix(base, moved, cloud * from);

  // Light passing through the fog.
  float light = fbm(uv * vec2(3.5, 8.0) + vec2(t * 0.03, t * 0.008));
  col *= 1.0 + m.g * (light - 0.5) * 0.22;

  gl_FragColor = vec4(col, 1.0);
}`;

function texture(gl: WebGLRenderingContext, unit: number, src: TexImageSource) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
}

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const i = new Image();
    i.decoding = 'async';
    i.onload = () => resolve(i);
    i.onerror = reject;
    i.src = src;
  });

/** Brings `img` to life in `canvas`, laid over it, while `awake()` says it can be seen. */
export async function runClouds(canvas: HTMLCanvasElement, img: HTMLImageElement, awake: () => boolean) {
  if (prefersReducedMotion()) return;
  let flowImg: HTMLImageElement;
  try {
    await img.decode();
    flowImg = await load(canvas.dataset.flow ?? '');
  } catch {
    return;
  }
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  });
  if (!gl) return;
  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = shader(gl.VERTEX_SHADER, VERT);
  const fs = shader(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  try {
    texture(gl, 0, img);
    texture(gl, 1, flowImg);
  } catch {
    return;
  }
  const u = (n: string) => gl.getUniformLocation(prog, n);
  gl.uniform1i(u('uImg'), 0);
  gl.uniform1i(u('uFlow'), 1);
  const uCover = u('uCover');
  const uTime = u('uTime');

  // The canvas covers its box as the picture does (object-fit: cover, at the picture's focus),
  // and has no more pixels than the picture has to give.
  const aspect = img.naturalWidth / img.naturalHeight;
  const size = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    const k = Math.min(1, img.naturalWidth / (w * Math.min(window.devicePixelRatio || 1, 2)));
    const cw = Math.max(1, Math.round(w * Math.min(window.devicePixelRatio || 1, 2) * k));
    const ch = Math.max(1, Math.round((cw * h) / w));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
      gl.viewport(0, 0, cw, ch);
    }
    const [fx, fy] = getComputedStyle(img)
      .objectPosition.split(' ')
      .map((v) => (v.endsWith('%') ? parseFloat(v) / 100 : 0.5));
    const box = w / h;
    const sx = box < aspect ? box / aspect : 1;
    const sy = box < aspect ? 1 : aspect / box;
    gl.uniform4f(uCover, sx, sy, (1 - sx) * fx, (1 - sy) * fy);
  };

  const t0 = performance.now();
  const draw = () => {
    gl.uniform1f(uTime, (performance.now() - t0) / 1000 + 40);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  size();
  draw();
  requestAnimationFrame(() => canvas.classList.add('is-on'));

  let frame = 0;
  let last = 0;
  const tick = (ms: number) => {
    frame = 0;
    if (document.hidden || !awake()) return;
    if (ms - last >= 32) {
      last = ms;
      draw();
    }
    frame = requestAnimationFrame(tick);
  };
  const go = () => {
    if (!frame && !document.hidden && awake()) frame = requestAnimationFrame(tick);
  };
  new ResizeObserver(() => {
    size();
    draw();
  }).observe(canvas);
  window.addEventListener('scroll', go, { passive: true });
  document.addEventListener('visibilitychange', go);
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    canvas.remove();
  });
  go();
}
