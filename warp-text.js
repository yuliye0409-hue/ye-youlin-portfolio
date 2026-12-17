// Vanilla WebGL2 port of React Bits WarpText (zero external dependencies).
// Renders crisp rasterized typography with liquid fbm warp, bulge/pinch/swirl
// pointer lens, spectral chromatic refraction, idle drift, ripple & intro settle.

const LENS_MODES = { bulge: 0, pinch: 1, swirl: 2 };
const INTRO_MS = 1600;
const RIPPLE_LIFE = 1.6;
const MAX_CLICKS = 4;

const VERT_SRC = `#version 300 es
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;

uniform sampler2D uTextTexture;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uTime;
uniform float uWarpStrength;
uniform float uWarpScale;
uniform float uSpeed;
uniform float uPointerInfluence;
uniform float uPointerStrength;
uniform float uRefraction;
uniform float uChromatic;
uniform float uRipple;
uniform float uMotion;
uniform float uLens;
uniform float uIntro;
uniform float uReveal;
uniform float uBackdrop;
uniform vec4 uClicks[4];

in vec2 vUv;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p *= 2.02;
    amplitude *= 0.5;
  }
  return value;
}

vec4 sampleText(vec2 uv) {
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return vec4(0.0);
  }
  return texture(uTextTexture, uv);
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  float time = uTime * uSpeed;
  float scale = max(uWarpScale, 0.001);

  vec2 drift = vec2(time * 0.055, -time * 0.045);
  float n1 = fbm(uv * scale * 3.1 + drift);
  float n2 = fbm((uv + 19.17) * scale * 3.4 - drift.yx);
  vec2 ambient = (vec2(n1, n2) - 0.5) * (uWarpStrength * 0.045 * uMotion + uIntro * 0.18);

  vec2 pointerDelta = uv - uPointer;
  vec2 aspectDelta = vec2(pointerDelta.x * aspect, pointerDelta.y);
  float dist = length(aspectDelta);
  float radius = max(uPointerInfluence, 0.001);
  float t = clamp(dist / radius, 0.0, 1.0);
  float lens = smoothstep(radius, 0.0, dist) * uPointerActive;
  float bulge = t * (1.0 - t) * (1.0 - t) * 6.75 * uPointerActive;
  vec2 dir = dist > 0.0001 ? vec2(aspectDelta.x / aspect, aspectDelta.y) / dist : vec2(0.0);

  float rippleWave = sin(dist * 28.0 - time * 4.2) * 0.5 + 0.5;
  float rippleRing = (rippleWave - 0.5) * uRipple;
  vec2 pointerWarp = dir * rippleRing * bulge * uPointerStrength * 0.016;

  if (uLens > 1.5) {
    float twist = (1.0 - t) * (1.0 - t) * uPointerActive * uPointerStrength * 2.4;
    float s = sin(twist);
    float c = cos(twist);
    vec2 turned = vec2(aspectDelta.x * c - aspectDelta.y * s, aspectDelta.x * s + aspectDelta.y * c);
    pointerWarp += vec2(turned.x / aspect, turned.y) - pointerDelta;
  } else {
    float side = uLens > 0.5 ? -1.0 : 1.0;
    pointerWarp -= dir * side * bulge * uPointerStrength * 0.045;
  }

  vec2 shock = vec2(0.0);
  float shockLight = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 click = uClicks[i];
    if (click.w <= 0.0) continue;
    vec2 clickDelta = uv - click.xy;
    vec2 clickAspect = vec2(clickDelta.x * aspect, clickDelta.y);
    float clickDist = length(clickAspect);
    float age = click.z;
    float offset = (clickDist - age * 0.9) / (0.06 + age * 0.06);
    float fade = 1.0 - smoothstep(0.0, 1.6, age);
    float energy = exp(-offset * offset) * fade * smoothstep(0.0, 0.08, age) * click.w;
    vec2 clickDir = clickDist > 0.0001 ? vec2(clickAspect.x / aspect, clickAspect.y) / clickDist : vec2(0.0);
    shock -= clickDir * offset * energy * 0.09;
    shockLight += energy;
  }

  vec2 bend = pointerWarp + shock;
  vec2 rest = uv + ambient;
  vec2 splitDir = ambient + bend;
  float splitLen = length(splitDir);
  splitDir = splitLen > 0.00001 ? splitDir / splitLen : vec2(0.7071, 0.7071);
  vec2 split = splitDir * uRefraction * 0.16 * (0.35 + lens * 1.65 + uIntro * 3.0);
  float dispersion = uChromatic * 0.5;

  vec3 ink = vec3(0.0);
  vec3 cover = vec3(0.0);
  vec3 weight = vec3(0.0);
  for (int i = 0; i < 7; i++) {
    float k = 1.0 - float(i) / 3.0;
    vec4 tap = sampleText(rest + bend * (1.0 + dispersion * k) + split * k);
    vec3 band = vec3(max(k, 0.0), 1.0 - abs(k), max(-k, 0.0));
    ink += tap.rgb * band;
    cover += tap.a * band;
    weight += band;
  }
  ink /= weight;
  cover /= weight;
  float a = max(max(cover.r, cover.g), cover.b);
  vec3 color = ink + (a - cover) * uBackdrop;
  color = min(color + (lens + shockLight * 0.5) * cover.g * 0.055, vec3(a));
  fragColor = vec4(color, a) * uReveal;
}
`;

const getFontValue = value => (typeof value === 'number' ? `${value}px` : value);
const smooth = value => value * value * (3 - 2 * value);

function getLuminance(color) {
  const probe = document.createElement('canvas');
  probe.width = 1;
  probe.height = 1;
  const ctx = probe.getContext('2d', { willReadFrequently: true });
  if (!ctx) return 1;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

function measureLine(ctx, line, letterSpacing) {
  const chars = Array.from(line);
  const textWidth = chars.reduce((width, ch) => width + ctx.measureText(ch).width, 0);
  return textWidth + Math.max(0, chars.length - 1) * letterSpacing;
}

function drawLine(ctx, line, x, y, letterSpacing) {
  const chars = Array.from(line);
  let cursor = x - measureLine(ctx, line, letterSpacing) / 2;
  chars.forEach((ch, index) => {
    ctx.fillText(ch, cursor, y);
    cursor += ctx.measureText(ch).width + (index === chars.length - 1 ? 0 : letterSpacing);
  });
}

function buildTextCanvas({ container, width, height, dpr, opts }) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.floor(width * dpr));
  canvas.height = Math.max(1, Math.floor(height * dpr));

  const ctx = canvas.getContext('2d');
  const resolvedColor = opts.color || 'currentColor';
  if (!ctx) return { canvas, ink: resolvedColor };

  const probe = document.createElement('span');
  probe.textContent = opts.text;
  Object.assign(probe.style, {
    position: 'absolute',
    visibility: 'hidden',
    pointerEvents: 'none',
    whiteSpace: 'pre',
    inset: '0 auto auto 0',
    color: resolvedColor,
    fontFamily: opts.fontFamily,
    fontSize: getFontValue(opts.fontSize),
    fontWeight: String(opts.fontWeight),
    letterSpacing: getFontValue(opts.letterSpacing),
    lineHeight: typeof opts.lineHeight === 'number' ? String(opts.lineHeight) : opts.lineHeight
  });
  container.appendChild(probe);
  const computed = window.getComputedStyle(probe);
  let fontSizePx = parseFloat(computed.fontSize) || 96;
  const ink = computed.color || resolvedColor;
  const fontFamily = computed.fontFamily || 'sans-serif';
  const fontWeight = computed.fontWeight || String(opts.fontWeight);
  let letterSpacing = computed.letterSpacing === 'normal' ? 0 : parseFloat(computed.letterSpacing) || 0;
  let lineHeight = parseFloat(computed.lineHeight);
  if (!Number.isFinite(lineHeight)) {
    lineHeight = fontSizePx * (typeof opts.lineHeight === 'number' ? opts.lineHeight : 0.9);
  }
  probe.remove();

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = ink;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const lines = String(opts.text || '').split('\n');
  const applyFont = () => {
    ctx.font = `${fontWeight} ${fontSizePx}px ${fontFamily}`;
  };
  applyFont();

  const maxWidth = width * 0.86;
  const maxHeight = height * 0.78;
  const widest = Math.max(...lines.map(line => measureLine(ctx, line, letterSpacing)), 1);
  const blockHeight = Math.max(lineHeight * lines.length, 1);
  const fit = Math.min(1, maxWidth / widest, maxHeight / blockHeight);

  if (fit < 1) {
    fontSizePx *= fit;
    letterSpacing *= fit;
    lineHeight *= fit;
    applyFont();
  }

  const startY = height / 2 - (lineHeight * (lines.length - 1)) / 2;
  lines.forEach((line, index) => drawLine(ctx, line, width / 2, startY + index * lineHeight, letterSpacing));

  return { canvas, ink };
}

function compileShader(gl, type, src) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(log || 'Shader compile failed');
  }
  return shader;
}

export function mountWarpText(container, options = {}) {
  if (!container) return null;

  const opts = {
    text: options.text ?? 'Yuli Studio',
    color: options.color ?? null,
    warpStrength: options.warpStrength ?? 0.08,
    warpScale: options.warpScale ?? 1.7,
    speed: options.speed ?? 0.55,
    lens: options.lens ?? 'bulge',
    pointerInfluence: options.pointerInfluence ?? 0.42,
    pointerStrength: options.pointerStrength ?? 0.38,
    refraction: options.refraction ?? 0.018,
    chromatic: options.chromatic ?? 0.35,
    idleDrift: options.idleDrift ?? 0.2,
    ripple: options.ripple ?? true,
    clickRipple: options.clickRipple ?? true,
    intro: options.intro ?? true,
    fontSize: options.fontSize ?? 'clamp(3rem, 10vw, 9rem)',
    fontWeight: options.fontWeight ?? 800,
    fontFamily: options.fontFamily ?? "'Poppins', -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif",
    letterSpacing: options.letterSpacing ?? '-0.06em',
    lineHeight: options.lineHeight ?? 0.9
  };

  const fallbackEl = container.querySelector('.warp-text__fallback');
  const canvas = document.createElement('canvas');
  canvas.style.position = 'absolute';
  canvas.style.inset = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  canvas.setAttribute('aria-hidden', 'true');

  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });

  if (!gl) {
    if (fallbackEl) fallbackEl.hidden = false;
    return { rasterize() {}, dispose() {} };
  }

  let prog;
  try {
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(prog) || 'Program link failed');
    }
  } catch {
    if (fallbackEl) fallbackEl.hidden = false;
    return { rasterize() {}, dispose() {} };
  }

  if (fallbackEl) fallbackEl.hidden = true;
  container.appendChild(canvas);

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const posLoc = gl.getAttribLocation(prog, 'position');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));

  const loc = name => gl.getUniformLocation(prog, name);
  const u = {
    textTexture: loc('uTextTexture'),
    resolution: loc('uResolution'),
    pointer: loc('uPointer'),
    pointerActive: loc('uPointerActive'),
    time: loc('uTime'),
    warpStrength: loc('uWarpStrength'),
    warpScale: loc('uWarpScale'),
    speed: loc('uSpeed'),
    pointerInfluence: loc('uPointerInfluence'),
    pointerStrength: loc('uPointerStrength'),
    refraction: loc('uRefraction'),
    chromatic: loc('uChromatic'),
    ripple: loc('uRipple'),
    motion: loc('uMotion'),
    lens: loc('uLens'),
    intro: loc('uIntro'),
    reveal: loc('uReveal'),
    backdrop: loc('uBackdrop'),
    clicks: loc('uClicks[0]')
  };

  let disposed = false;
  let contextLost = false;
  let visible = true;
  let pageVisible = !document.hidden;
  let reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  let rasterVersion = 0;
  let textReady = false;
  let introProgress = opts.intro && !reduceMotion ? 0 : 1;
  let lastFrame = 0;
  let frameCount = 0;
  let lastInk = '';
  let backdropVal = 0;
  let raf = 0;

  const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: 0, activeTarget: 0 };
  const clicks = new Float32Array(MAX_CLICKS * 4);
  for (let i = 0; i < MAX_CLICKS; i++) {
    clicks[i * 4] = 0.5;
    clicks[i * 4 + 1] = 0.5;
  }
  let clickSlot = 0;
  const startTime = performance.now();

  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  function renderOnce(elapsed = 0, settle = 0) {
    if (disposed || contextLost) return;
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.uniform1i(u.textTexture, 0);
    gl.uniform2f(u.resolution, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.uniform2f(u.pointer, pointer.x, pointer.y);
    gl.uniform1f(u.pointerActive, reduceMotion ? pointer.active * 0.35 : pointer.active);
    gl.uniform1f(u.time, reduceMotion ? 0 : elapsed);
    gl.uniform1f(u.warpStrength, opts.warpStrength);
    gl.uniform1f(u.warpScale, opts.warpScale);
    gl.uniform1f(u.speed, opts.speed);
    gl.uniform1f(u.pointerInfluence, opts.pointerInfluence);
    gl.uniform1f(u.pointerStrength, opts.pointerStrength);
    gl.uniform1f(u.refraction, opts.refraction);
    gl.uniform1f(u.chromatic, opts.chromatic);
    gl.uniform1f(u.ripple, opts.ripple ? 1 : 0);
    gl.uniform1f(u.motion, reduceMotion ? 0 : 1);
    gl.uniform1f(u.lens, LENS_MODES[opts.lens] ?? 0);
    gl.uniform1f(u.intro, settle * settle * settle);
    gl.uniform1f(u.reveal, textReady ? smooth(Math.min(1, introProgress / 0.45)) : 0);
    gl.uniform1f(u.backdrop, backdropVal);
    gl.uniform4fv(u.clicks, clicks);
    gl.bindVertexArray(vao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
  }

  async function rasterize() {
    const version = ++rasterVersion;
    if (document.fonts?.ready) {
      try { await document.fonts.ready; } catch {}
    }
    if (disposed || contextLost || version !== rasterVersion) return;

    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    lastInk = window.getComputedStyle(container).color;
    const raster = buildTextCanvas({
      container,
      width: rect.width,
      height: rect.height,
      dpr,
      opts
    });

    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, raster.canvas);
    backdropVal = getLuminance(raster.ink) < 0.5 ? 1 : 0;
    textReady = true;
    renderOnce((performance.now() - startTime) * 0.001, 1 - introProgress);
  }

  function resize() {
    if (disposed || contextLost) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    rasterize();
  }

  function onPointerMove(event) {
    if (event.pointerType === 'touch') return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pointer.tx = (event.clientX - rect.left) / rect.width;
    pointer.ty = 1 - (event.clientY - rect.top) / rect.height;
    pointer.activeTarget = 1;
  }

  function onPointerLeave() {
    pointer.activeTarget = 0;
  }

  function onPointerDown(event) {
    if (!opts.clickRipple) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const base = clickSlot * 4;
    clickSlot = (clickSlot + 1) % MAX_CLICKS;
    clicks[base] = (event.clientX - rect.left) / rect.width;
    clicks[base + 1] = 1 - (event.clientY - rect.top) / rect.height;
    clicks[base + 2] = 0;
    clicks[base + 3] = reduceMotion ? 0.35 : 1;
  }

  function onContextLost(event) {
    event.preventDefault();
    contextLost = true;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (fallbackEl) fallbackEl.hidden = false;
  }

  function onVisibility() {
    pageVisible = !document.hidden;
    if (pageVisible && visible && !raf) raf = requestAnimationFrame(loop);
    if (!pageVisible && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  function onReducedMotion(event) {
    reduceMotion = event.matches;
    if (reduceMotion) introProgress = 1;
    renderOnce((performance.now() - startTime) * 0.001, 1 - introProgress);
  }

  function loop(now) {
    if (disposed || contextLost) return;
    const elapsed = (now - startTime) * 0.001;
    const delta = lastFrame ? Math.min(now - lastFrame, 50) : 16;
    lastFrame = now;
    frameCount += 1;

    if (textReady && introProgress < 1) {
      introProgress = Math.min(1, introProgress + delta / INTRO_MS);
    }
    const settle = 1 - introProgress;

    if (textReady && frameCount % 15 === 0 && window.getComputedStyle(container).color !== lastInk) {
      rasterize();
    }

    const drift = Math.min(Math.max(opts.idleDrift, 0), 1);
    const engaged = pointer.activeTarget > 0;
    const idleX = 0.5 + Math.sin(elapsed * 0.33) * (0.08 + drift * 0.2);
    const idleY = 0.5 + Math.cos(elapsed * 0.27) * (0.06 + drift * 0.2);
    const follow = 1 - Math.exp(-delta / (engaged ? 130 : 470));

    pointer.x += ((engaged ? pointer.tx : idleX) - pointer.x) * follow;
    pointer.y += ((engaged ? pointer.ty : idleY) - pointer.y) * follow;
    pointer.active += ((engaged ? 1 : drift) - pointer.active) * (1 - Math.exp(-delta / 270));

    for (let i = 0; i < MAX_CLICKS; i++) {
      const base = i * 4;
      if (clicks[base + 3] <= 0) continue;
      clicks[base + 2] += delta / 1000;
      if (clicks[base + 2] > RIPPLE_LIFE) clicks[base + 3] = 0;
    }

    renderOnce(elapsed, settle);
    raf = requestAnimationFrame(loop);
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && pageVisible && !raf) raf = requestAnimationFrame(loop);
      if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    },
    { threshold: 0 }
  );
  intersectionObserver.observe(container);

  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('webglcontextlost', onContextLost, false);
  document.addEventListener('visibilitychange', onVisibility);
  mediaQuery?.addEventListener('change', onReducedMotion);

  resize();
  raf = requestAnimationFrame(loop);

  return {
    setColor(nextColor) {
      opts.color = nextColor ?? null;
      rasterize();
    },
    rasterize,
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      document.removeEventListener('visibilitychange', onVisibility);
      mediaQuery?.removeEventListener('change', onReducedMotion);
      if (!contextLost) {
        try {
          gl.deleteTexture(texture);
          gl.deleteBuffer(vbo);
          gl.deleteVertexArray(vao);
          gl.deleteProgram(prog);
          gl.getExtension('WEBGL_lose_context')?.loseContext();
        } catch {}
      }
      if (canvas.parentNode === container) container.removeChild(canvas);
    }
  };
}
