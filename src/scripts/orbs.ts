// The orbs, alive. They drift round the opening screen like bubbles (runOrbs, by each one's
// path), and what's inside them moves: each orb is still his picture of a glass sphere, but drawn
// by a small shader. The glass (its rim and highlights) stays exactly where it is, while what's
// inside turns slowly like a galaxy (the middle running a little ahead, then a little behind,
// never backwards), churns like smoke, and its stars twinkle, with a few more that flare and
// fade. The forest's own orb's wisp of smoke sways above it. The light inside stays put while the
// clouds and stars move through it (the picture's broad light is kept from the still picture,
// only its finer detail travels).
//
// Every frame is worked out from the time alone, so it can be drawn at any moment (the lab page in
// public/_ref renders it frame by frame). Without WebGL they still travel, as their pictures;
// under Reduce Motion nothing moves.
//
// Each orb is light on nothing: its pictures are transparent where they're dark, and the shader
// draws its light with the same transparency, so an orb fades cleanly over whatever is behind it
// (screen-blended over the forest it looks just as it did on black).

import { prefersReducedMotion } from './frame';

/** Where the glass sphere is in its picture, and how it moves. */
export interface OrbLook {
  /** The sphere's centre (fractions of the picture's width and height) and radius (of its width). */
  sphere: [number, number, number];
  /** Sets this orb apart from the others: where in its turn and twinkle it starts. */
  seed: number;
  /** Which way it turns: 1 clockwise, -1 the other way. */
  dir: number;
  /** The forest's orb: its wisp of smoke sways. */
  smoke?: boolean;
  /** Canvas pixels per screen pixel, before the screen's own density (a blurred orb needs fewer). */
  res?: number;
  /** Small or soft enough that its insides couldn't be seen moving: its picture stays. */
  still?: boolean;
}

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
uniform sampler2D uTex;
uniform sampler2D uLow;
uniform vec3 uSphere;
uniform vec2 uAspect;
uniform float uTime;
uniform float uDir;
uniform float uSmoke;
uniform float uPx;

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
mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}
vec2 toUv(vec2 p) { return uSphere.xy + p * uSphere.z * uAspect; }
// Light on nothing: as opaque as it is bright (premultiplied), so where there's no light there's
// nothing at all, never black.
vec4 light(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return vec4(c, max(c.r, max(c.g, c.b)));
}

void main() {
  vec3 base = texture2D(uTex, vUv).rgb;
  vec2 p = (vUv - uSphere.xy) / (uSphere.z * uAspect);
  float r = length(p);
  float t = uTime;

  if (r >= 0.99) {
    // Outside the glass: only the forest orb's wisp of smoke moves, swaying as it rises.
    if (uSmoke > 0.5) {
      float up = smoothstep(1.15, 1.7, r) * smoothstep(0.3, 0.7, -p.y / r);
      vec2 n = vec2(fbm(p * 1.8 + vec2(0.0, t * 0.16)), fbm(p * 1.8 + vec2(7.3, t * 0.13))) - 0.47;
      base = texture2D(uTex, toUv(p + n * 0.2 * up + vec2(0.0, 0.03 * up))).rgb;
    }
    gl_FragColor = light(base);
    return;
  }

  // Inside: a steady turn, the middle running a little ahead and then behind (never backwards)...
  float rr = r * r;
  float spin = uDir * (t * 0.075 + 0.3 * sin(t * 0.17) * (1.0 - rr));
  vec2 q = rot(spin) * p;
  // ...and a slow churn, strongest in the middle.
  vec2 n = vec2(fbm(q * 2.4 + vec2(1.7, t * 0.07)), fbm(q * 2.4 + vec2(8.3, -t * 0.06))) - 0.47;
  q += n * 0.12 * (1.0 - rr);
  // Never reach into the rim for it, so the glass's own highlights never travel round: nearing
  // the glass, what's inside is drawn from ever closer in (squeezed gently, never cut off).
  float qr = length(q);
  float fr = qr < 0.7 ? qr : 0.7 + 0.2 * (1.0 - exp(-(qr - 0.7) / 0.2));
  q *= fr / max(qr, 0.0001);

  vec3 moving = texture2D(uTex, toUv(q)).rgb;
  vec3 lowMove = texture2D(uLow, toUv(q)).rgb;
  vec3 lowStill = texture2D(uLow, vUv).rgb;
  vec3 detail = moving - lowMove;
  // The light stays where it is; the clouds and stars move through it.
  vec3 inner = mix(lowMove, lowStill, 0.7) + detail;

  // Its stars twinkle, each at its own pace.
  float star = smoothstep(0.08, 0.28, dot(detail, vec3(0.299, 0.587, 0.114)));
  float tw = noise(q * 26.0 + vec2(t * 0.9, -t * 0.7));
  inner += detail * star * (0.35 + 1.5 * tw * tw - 1.0);

  // And a few more flare up and fade, turning with it.
  vec2 g = q * 7.0;
  vec2 cell = floor(g);
  float h = hash(cell + 3.1);
  if (h < 0.32) {
    vec2 pos = cell + 0.25 + 0.5 * vec2(hash(cell + 11.7), hash(cell + 27.3));
    vec2 d = rot(-spin) * ((g - pos) / 7.0);
    // A star is a set size in the picture; drawn smaller than a pixel, it dims rather than grows.
    float s = max(0.007, 0.8 * uPx);
    float k = 0.007 * 0.007 / (s * s);
    float core = exp(-dot(d, d) / (2.0 * s * s));
    float glint = exp(-abs(d.x) / (s * 5.0)) * exp(-abs(d.y) / (s * 0.7))
                + exp(-abs(d.y) / (s * 5.0)) * exp(-abs(d.x) / (s * 0.7));
    float life = pow(0.5 + 0.5 * sin(t * (0.5 + h * 2.0) + h * 61.0), 12.0);
    vec3 tint = mix(vec3(1.0, 0.8, 0.95), vec3(0.8, 0.95, 1.0), hash(cell + 5.5));
    inner += tint * (core + glint * 0.35) * life * k * 0.9 * (1.0 - smoothstep(0.6, 0.82, r));
  }

  // The glass itself, exactly as drawn.
  vec3 col = mix(inner, base, smoothstep(0.82, 0.96, r));
  gl_FragColor = light(col);
}`;

/** The picture's broad light: the picture made tiny, halving as it goes so nothing is skipped. */
function broadLight(img: HTMLImageElement, long = 18): HTMLCanvasElement {
  let src: CanvasImageSource = img;
  let w = img.naturalWidth;
  let h = img.naturalHeight;
  const step = (nw: number, nh: number) => {
    const c = document.createElement('canvas');
    c.width = nw;
    c.height = nh;
    const x = c.getContext('2d')!;
    x.imageSmoothingQuality = 'high';
    x.drawImage(src, 0, 0, nw, nh);
    src = c;
    w = nw;
    h = nh;
    return c;
  };
  while (Math.max(w, h) > long * 2) step(Math.ceil(w / 2), Math.ceil(h / 2));
  const k = long / Math.max(w, h);
  return step(Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k)));
}

function texture(gl: WebGLRenderingContext, unit: number, src: TexImageSource) {
  const tex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  // Premultiplied, so a transparent picture reads as its light on black, as the shader expects.
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
}

export interface OrbDrawing {
  /** Draws the orb as it is at t seconds. */
  draw(t: number): void;
  /** Matches the canvas to its size on screen, times `density` canvas pixels per screen pixel. */
  resize(density: number): void;
}

/** A shader drawing of `img` into `canvas`, or null where WebGL can't be had. */
export function makeOrb(canvas: HTMLCanvasElement, img: HTMLImageElement, look: OrbLook): OrbDrawing | null {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    powerPreference: 'low-power',
  });
  if (!gl) return null;

  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = shader(gl.VERTEX_SHADER, VERT);
  const fs = shader(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

  texture(gl, 0, img);
  texture(gl, 1, broadLight(img));
  const u = (name: string) => gl.getUniformLocation(prog, name);
  gl.uniform1i(u('uTex'), 0);
  gl.uniform1i(u('uLow'), 1);
  gl.uniform3f(u('uSphere'), look.sphere[0], look.sphere[1], look.sphere[2]);
  gl.uniform2f(u('uAspect'), 1, img.naturalWidth / img.naturalHeight);
  gl.uniform1f(u('uDir'), look.dir);
  gl.uniform1f(u('uSmoke'), look.smoke ? 1 : 0);
  const uTime = u('uTime');
  const uPx = u('uPx');

  return {
    draw(t) {
      gl.uniform1f(uTime, t + look.seed * 53);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    resize(density) {
      // Never more canvas than twice the picture has to give.
      const w = Math.max(1, Math.round(Math.min(canvas.clientWidth * density, img.naturalWidth * 2)));
      const h = Math.max(1, Math.round((w * img.naturalHeight) / img.naturalWidth));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform1f(uPx, 1 / (look.sphere[2] * w));
    },
  };
}

/** How an orb travels, worked out from the time alone. */
export interface OrbPath {
  /** Seconds for one sweep across the screen and back, and for one up and down. */
  tx: number;
  ty: number;
  /** Its wobble side to side (px), and seconds for one. */
  wob: number;
  wobT: number;
  /** The share of the screen's height it keeps to, top to bottom (all of it unless said). */
  band?: [number, number];
}

const TAU = Math.PI * 2;
const clamp1 = (v: number) => Math.min(1, Math.max(-1, v));

/**
 * One way across, from -1 to 1 and back, never quite repeating: a slow sweep and a quicker
 * meander, both starting from `from` (so it sets off from where the page put it), the sweep
 * setting off one way or the other.
 */
function sweep(period: number, from: number, back: boolean) {
  const a = Math.asin(clamp1(from));
  const p1 = back ? Math.PI - a : a;
  const p2 = back ? a : Math.PI - a;
  return (t: number) => 0.78 * Math.sin((TAU * t) / period + p1) + 0.22 * Math.sin((TAU * t) / (period * 0.37) + p2);
}

/**
 * Brings the opening screen's orbs to life: each `[data-orb]` drifts across the screen by its
 * `data-path` (on its `.orb__drift`), always wholly on it, and its insides move, drawn from its
 * picture by its `data-look`.
 */
export function runOrbs(stage: HTMLElement) {
  if (prefersReducedMotion()) return;
  const density = () => Math.min(window.devicePixelRatio || 1, 2);
  const t0 = performance.now();
  const now = () => (performance.now() - t0) / 1000;

  type Mover = {
    el: HTMLElement;
    drift: HTMLElement;
    path: OrbPath;
    depth: number;
    ph: number;
    back: boolean;
    // Where the page put it (its middle, its top), its size, and the box its middle keeps to.
    x0: number;
    y0: number;
    w: number;
    h: number;
    box: [number, number, number, number];
    ux?: (t: number) => number;
    uy?: (t: number) => number;
  };
  const movers: Mover[] = Array.from(stage.querySelectorAll<HTMLElement>('[data-orb]')).flatMap((el, i) => {
    const drift = el.querySelector<HTMLElement>('.orb__drift');
    if (!drift || !el.dataset.path) return [];
    return [
      {
        el,
        drift,
        path: JSON.parse(el.dataset.path) as OrbPath,
        depth: Number(el.dataset.depth ?? 1),
        // Each at its own point in its wobbles (the golden angle apart), half setting off each way.
        ph: i * 2.39996,
        back: i % 2 === 1,
        x0: 0,
        y0: 0,
        w: 0,
        h: 0,
        box: [0, 0, 0, 0],
      },
    ];
  });

  // The box each one keeps to: the screen, less room for its wobble and for the cursor's push
  // (hero.ts moves the nearer ones further), so not a sliver of it ever leaves the screen.
  const measure = () => {
    const W = stage.clientWidth || 1;
    const H = stage.clientHeight || 1;
    for (const m of movers) {
      m.w = m.el.offsetWidth;
      m.h = m.el.offsetHeight;
      m.x0 = m.el.offsetLeft; // its middle: the page centres it on its left (translate -50%)
      m.y0 = m.el.offsetTop;
      const mx = 10 + m.path.wob * 1.35 + 26 * m.depth;
      const my = 8 + m.path.wob * 0.3 + 16 * m.depth;
      const [b0, b1] = m.path.band ?? [0, 1];
      let left = mx + m.w / 2;
      let right = W - mx - m.w / 2;
      let top = H * b0 + my;
      let bottom = H * b1 - my - m.h;
      if (right < left) left = right = W / 2;
      if (bottom < top) top = bottom = (top + bottom) / 2;
      m.box = [left, right, top, bottom];
      // Its journey starts where the page put it (worked out once, so a resize never jolts it).
      if (!m.ux || !m.uy) {
        const fromX = (m.x0 - (left + right) / 2) / ((right - left) / 2 || 1);
        const fromY = (m.y0 - (top + bottom) / 2) / ((bottom - top) / 2 || 1);
        m.ux = sweep(m.path.tx, fromX, m.back);
        m.uy = sweep(m.path.ty, fromY, !m.back);
      }
    }
  };
  const place = (t: number) => {
    for (const m of movers) {
      const { path: p, ph, box } = m;
      const [left, right, top, bottom] = box;
      const x = (left + right) / 2 + ((right - left) / 2) * m.ux!(t) + p.wob * Math.sin((TAU * t) / p.wobT + ph);
      const y = (top + bottom) / 2 + ((bottom - top) / 2) * m.uy!(t) + p.wob * 0.25 * Math.sin((TAU * t) / (p.wobT * 0.8) + ph * 1.3);
      // And it squashes and stretches a touch as it wobbles, like a bubble.
      const s = 0.022 * Math.sin((TAU * 2 * t) / p.wobT + ph);
      m.drift.style.transform = `translate3d(${(x - m.x0).toFixed(1)}px, ${(y - m.y0).toFixed(1)}px, 0) scale(${(1 + s).toFixed(4)}, ${(1 - s).toFixed(4)})`;
    }
  };

  // Their insides, where WebGL can draw them.
  const live: { canvas: HTMLCanvasElement; orb: OrbDrawing; res: number }[] = [];
  const start = async (el: HTMLElement) => {
    const img = el.querySelector<HTMLImageElement>('img');
    if (!img || !el.dataset.look) return;
    const look = JSON.parse(el.dataset.look) as OrbLook;
    if (look.still) return;
    try {
      await img.decode();
    } catch {
      return;
    }
    const canvas = document.createElement('canvas');
    canvas.className = 'orb__gl';
    canvas.setAttribute('aria-hidden', 'true');
    img.after(canvas);
    let orb: OrbDrawing | null = null;
    try {
      orb = makeOrb(canvas, img, look);
    } catch {
      // A picture served from elsewhere can't be handed to WebGL; it stays as it is.
    }
    if (!orb) {
      canvas.remove();
      return;
    }
    const res = look.res ?? 1;
    orb.resize(density() * res);
    orb.draw(now());
    live.push({ canvas, orb, res });
    // In over the still picture, then the picture rests.
    requestAnimationFrame(() => {
      canvas.classList.add('is-on');
      setTimeout(() => img.classList.add('is-off'), 900);
    });
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      img.classList.remove('is-off');
      canvas.remove();
      live.splice(
        live.findIndex((l) => l.canvas === canvas),
        1,
      );
    });
  };

  const resting = () => document.hidden || stage.classList.contains('orbs-off');

  // They travel every frame; their insides are drawn about 30 times a second, which is plenty
  // for something moving that slowly.
  let frame = 0;
  let last = 0;
  const tick = (ms: number) => {
    frame = 0;
    if (resting()) return;
    const t = now();
    place(t);
    if (ms - last >= 30) {
      last = ms;
      for (const l of live) l.orb.draw(t);
    }
    frame = requestAnimationFrame(tick);
  };
  const go = () => {
    if (!frame && !resting()) frame = requestAnimationFrame(tick);
  };

  new MutationObserver(go).observe(stage, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', go);
  new ResizeObserver(() => {
    measure();
    for (const l of live) {
      l.orb.resize(density() * l.res);
      l.orb.draw(now());
    }
  }).observe(stage);

  measure();
  place(0);
  go();
  stage.querySelectorAll<HTMLElement>('[data-orb]').forEach((el) => void start(el));
}
