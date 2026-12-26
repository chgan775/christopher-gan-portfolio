'use client';

// React Bits ShapeWaves — ported to universal WebGL2 (ogl) with the exact same
// 3D Perlin fbm wave bands, SDF shapes, radial intro wave, and 2D ripple physics
// so it runs reliably across all browsers and standalone HTML without WebGPU failures.
import { useEffect, useRef, useState } from 'react';
import { Mesh, Program, Renderer, Texture, Triangle } from 'ogl';

import './ShapeWaves.css';

const SHAPE_MODES = { mixed: 0, squares: 1, circles: 2, triangles: 3 };
const MAX_DPR = 2;
const NOISE_CELLS = 32;
const TIME_RATE = 0.1;
const SIMULATION_STEP = 1 / 60;
const WAVE_SPEED = 0.42;
const WAVE_FRICTION = 0.94;
const WAVE_DECAY = 0.972;
const SETTLED_THRESHOLD = 0.01;
const INTRO_BAND = 0.2;
const INTRO_WARP = 0.3;
const INTRO_JITTER = 0.16;
const INTRO_END = 1 + INTRO_WARP + INTRO_JITTER + INTRO_BAND;

const VERTEX_SHADER = `#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
precision highp int;

uniform vec2 uResolution;
uniform vec4 uPlacement;
uniform vec4 uGrid;
uniform vec4 uField;
uniform vec4 uMotion;
uniform vec3 uColor;
uniform vec3 uHoverColor;
uniform vec3 uBackground;
uniform sampler2D tCharges;

in vec2 vUv;
out vec4 fragColor;

const vec2 SEED = vec2(12.9898, 78.233);

vec3 mod289v3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289v4(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289v4(((x * 34.0) + 10.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
vec3 fadeCurve(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }

float cnoise(vec3 P) {
  vec3 Pi0 = floor(P);
  vec3 Pi1 = Pi0 + vec3(1.0);
  Pi0 = mod289v3(Pi0);
  Pi1 = mod289v3(Pi1);
  vec3 Pf0 = fract(P);
  vec3 Pf1 = Pf0 - vec3(1.0);
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(vec4(0.0), gx0) - 0.5);
  gy0 -= sz0 * (step(vec4(0.0), gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(vec4(0.0), gx1) - 0.5);
  gy1 -= sz1 * (step(vec4(0.0), gy1) - 0.5);

  vec3 g000 = vec3(gx0.x, gy0.x, gz0.x);
  vec3 g100 = vec3(gx0.y, gy0.y, gz0.y);
  vec3 g010 = vec3(gx0.z, gy0.z, gz0.z);
  vec3 g110 = vec3(gx0.w, gy0.w, gz0.w);
  vec3 g001 = vec3(gx1.x, gy1.x, gz1.x);
  vec3 g101 = vec3(gx1.y, gy1.y, gz1.y);
  vec3 g011 = vec3(gx1.z, gy1.z, gz1.z);
  vec3 g111 = vec3(gx1.w, gy1.w, gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 f = fadeCurve(Pf0);
  vec4 nz = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), f.z);
  vec2 ny = mix(nz.xy, nz.zw, f.y);
  return 2.2 * mix(ny.x, ny.y, f.x);
}

float fbm(vec3 p) {
  float total = 0.0;
  float amplitude = 1.0;
  float weight = 0.0;
  float frequency = 1.0;
  for (int i = 0; i < 2; i++) {
    total += amplitude * cnoise(p * frequency);
    weight += amplitude;
    amplitude *= 0.5;
    frequency *= 2.0;
  }
  return total / weight;
}

float sdIsoscelesTriangle(vec2 point, vec2 q) {
  vec2 p = vec2(abs(point.x), point.y);
  vec2 a = p - q * clamp(dot(p, q) / dot(q, q), 0.0, 1.0);
  vec2 b = p - q * vec2(clamp(p.x / q.x, 0.0, 1.0), 1.0);
  float s = -sign(q.y);
  vec2 d = min(vec2(dot(a, a), s * (p.x * q.y - p.y * q.x)), vec2(dot(b, b), s * (p.y - q.y)));
  return -sqrt(d.x) * sign(d.y);
}

float shapeDistance(vec2 p, int shape, float c) {
  if (shape == 0) { return max(abs(p.x), abs(p.y)) - c; }
  if (shape == 1) { return length(p) - c; }
  return sdIsoscelesTriangle(vec2(p.x, p.y + c), vec2(c, 2.0 * c));
}

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  vec2 resolution = uResolution;
  float cellPx = uGrid.x;
  float dotSize = uGrid.y;
  int mode = int(uGrid.z + 0.5);
  int cols = int(uGrid.w + 0.5);

  vec2 pixel = uv * resolution;
  vec2 origin = uPlacement.xy;
  int rows = int(uPlacement.z + 0.5);
  vec2 cell = floor((pixel - origin) / cellPx);
  int cx = int(cell.x);
  int cy = int(cell.y);
  if (cy < 0 || cy >= rows || cx < 0 || cx >= cols) {
    fragColor = vec4(uBackground, 1.0);
    return;
  }

  vec2 center = origin + (cell + 0.5) * cellPx;
  vec2 local = (pixel - center) / (cellPx * 0.5);
  vec2 cellUv = center / resolution;

  float level = 1.0;
  float fade = uMotion.w;
  if (fade > 0.0) {
    vec2 q = abs(uv * 2.0 - 1.0);
    float radius = pow(pow(q.x, 2.5) + pow(q.y, 2.5), 1.0 / 2.5) / pow(2.0, 1.0 / 2.5);
    level = 1.0 - smoothstep(max(0.0, 1.0 - fade * 2.2), 1.0, radius);
  }

  float noise = fbm(vec3((center + uMotion.xy) / uField.x + SEED, uField.w));
  float tone = clamp((noise * 0.5 + 0.5 - uField.y) * uField.z + 0.5, 0.0, 1.0);
  int band = int(min(tone, 0.999999) * 3.0);

  float charge = texelFetch(tCharges, ivec2(cx, cy), 0).r;
  int stepped = (band + int(clamp(charge, 0.0, 0.999) * 3.0)) % 3;

  int shape = 2 - stepped;
  float size = dotSize;
  if (mode != 0) {
    shape = mode - 1;
    size = dotSize * mix(0.28, 1.0, float(stepped) / 2.0);
  }

  float introProgress = uPlacement.w;
  float front = 0.0;
  if (introProgress < ${INTRO_END.toFixed(2)}) {
    float radial = length((center - resolution * 0.5) / (resolution * 0.5)) * 0.70710678;
    float warp = cnoise(vec3(cellUv * vec2(3.2, 2.4) + SEED, 4.7)) * ${INTRO_WARP.toFixed(2)};
    float jitter = hash21(cell) * ${INTRO_JITTER.toFixed(2)};
    float spread = radial + warp + jitter + ${INTRO_WARP.toFixed(2)};
    float bandWidth = ${INTRO_BAND.toFixed(2)} * (0.6 + 0.8 * hash21(cell + vec2(17.0, 9.0)));
    float t = clamp((introProgress - spread) / bandWidth, 0.0, 1.0);
    if (t <= 0.0) {
      fragColor = vec4(uBackground, 1.0);
      return;
    }
    float back = t - 1.0;
    size = max(size * (1.0 + 2.70158 * back * back * back + 1.70158 * back * back), 0.02);
    front = 1.0 - smoothstep(0.0, 1.0, abs(introProgress - spread) / bandWidth);
  }

  float aa = 2.0 / cellPx;
  float coverage = smoothstep(aa, -aa, shapeDistance(local, shape, size));
  vec3 tint = mix(uColor, uHoverColor, max(smoothstep(0.12, 0.8, charge), front * 0.35));
  vec3 rgb = mix(uBackground, tint, coverage * level);
  fragColor = vec4(rgb, 1.0);
}
`;

const parseColor = (value, fallback) => {
  const source = typeof value === 'string' ? value.trim() : '';
  const match = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(source) || /^#?([\da-f]{6})$/i.exec(fallback);
  let hex = match[1];
  if (hex.length === 3) hex = hex.replace(/./g, char => char + char);
  return [0, 2, 4].map(offset => parseInt(hex.slice(offset, offset + 2), 16) / 255);
};

export default function ShapeWaves({
  shapes = 'circles',
  cellSize = 10,
  dotSize = 0.75,
  color = '#929292',
  hoverColor = '#10b981',
  backgroundColor = '#f7f7f5',
  speed = 1,
  scale = 1,
  contrast = 1,
  brightness = 0.45,
  flow = 0,
  direction = 0,
  fade = 0.22,
  interactive = true,
  splashRadius = 52,
  splashStrength = 0.55,
  intro = true,
  introDuration = 1.5,
  introKey = 0,
  paused = false,
  onError,
  className = ''
}) {
  const rootRef = useRef(null);
  const [ready, setReady] = useState(false);
  const settingsRef = useRef(null);
  const wakeRef = useRef(() => {});
  const applySettingsRef = useRef(() => {});
  const replayRef = useRef(() => {});
  const onErrorRef = useRef(onError);

  settingsRef.current = {
    shapes,
    cellSize: Math.max(2, cellSize),
    dotSize,
    color,
    hoverColor,
    backgroundColor,
    speed,
    scale: Math.max(0.05, scale),
    contrast,
    brightness,
    flow,
    direction,
    fade,
    interactive,
    splashRadius,
    splashStrength,
    intro,
    introDuration: Math.max(0.1, introDuration),
    paused
  };
  onErrorRef.current = onError;

  const settingsSignature = [
    shapes,
    cellSize,
    dotSize,
    color,
    hoverColor,
    backgroundColor,
    speed,
    scale,
    contrast,
    brightness,
    flow,
    direction,
    fade,
    interactive,
    splashRadius,
    splashStrength,
    intro,
    introDuration,
    paused
  ].join('|');

  useEffect(() => {
    applySettingsRef.current();
  }, [settingsSignature]);

  useEffect(() => {
    if (introKey) replayRef.current();
  }, [introKey]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    let renderer;
    let gl;
    let canvas;
    try {
      renderer = new Renderer({
        dpr: Math.min(window.devicePixelRatio || 1, MAX_DPR),
        alpha: false,
        antialias: false
      });
      gl = renderer.gl;
      canvas = gl.canvas;
      canvas.className = 'shape-waves__canvas';
      root.appendChild(canvas);
    } catch (error) {
      onErrorRef.current?.(error instanceof Error ? error : new Error(String(error)));
      return undefined;
    }

    const geometry = new Triangle(gl);
    const chargeTexture = new Texture(gl, {
      image: new Uint8Array(4),
      width: 1,
      height: 1,
      generateMipmaps: false,
      flipY: false,
      minFilter: gl.NEAREST,
      magFilter: gl.NEAREST
    });

    const uniforms = {
      uResolution: { value: [1, 1] },
      uPlacement: { value: [0, 0, 1, INTRO_END] },
      uGrid: { value: [10, 0.75, 2, 1] },
      uField: { value: [320, 0.5, 2.8, 0] },
      uMotion: { value: [0, 0, 0, 0.22] },
      uColor: { value: parseColor(color, '#929292') },
      uHoverColor: { value: parseColor(hoverColor, '#10b981') },
      uBackground: { value: parseColor(backgroundColor, '#f7f7f5') },
      tCharges: { value: chargeTexture }
    };

    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      uniforms,
      depthTest: false,
      depthWrite: false
    });
    const mesh = new Mesh(gl, { geometry, program });

    let disposed = false;
    let frameId = 0;
    let lastFrameTime = 0;
    let time = 0;
    let drift = [0, 0];
    let visible = true;
    let presented = false;
    let cols = 1;
    let rows = 1;
    let cellPx = 10;
    let gridOrigin = [0, 0];
    let charges = new Float32Array(1);
    let heights = new Float32Array(1);
    let previousHeights = new Float32Array(1);
    let chargePixels = new Uint8Array(4);
    let simulationBacklog = 0;
    let introStart = 0;
    let introProgress = INTRO_END;
    let introArmed = false;
    let lastIntro = false;
    let chargesActive = false;
    let bounds = null;
    const pointer = { x: 0, y: 0, at: 0, inside: false };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const uploadCharges = () => {
      for (let i = 0; i < charges.length; i++) {
        const v = Math.min(255, Math.max(0, Math.round(charges[i] * 255)));
        chargePixels[i * 4] = v;
        chargePixels[i * 4 + 3] = 255;
      }
      chargeTexture.image = chargePixels;
      chargeTexture.width = cols;
      chargeTexture.height = rows;
      chargeTexture.needsUpdate = true;
    };

    const configureGrid = () => {
      const settings = settingsRef.current;
      const dpr = renderer.dpr;
      const width = canvas.width;
      const height = canvas.height;
      const nextCols = Math.max(1, Math.round(width / (settings.cellSize * dpr)));
      cellPx = width / nextCols;
      const nextRows = Math.max(1, Math.floor(height / cellPx));
      gridOrigin = [0, (height - nextRows * cellPx) / 2];
      if (nextCols === cols && nextRows === rows && charges.length === cols * rows) return;
      cols = nextCols;
      rows = nextRows;
      charges = new Float32Array(cols * rows);
      heights = new Float32Array(cols * rows);
      previousHeights = new Float32Array(cols * rows);
      chargePixels = new Uint8Array(cols * rows * 4);
      chargesActive = false;
      uploadCharges();
    };

    const stepRipples = () => {
      const lastCol = cols - 1;
      const lastRow = rows - 1;
      let peak = 0;
      for (let row = 0; row < rows; row++) {
        const up = (row === 0 ? row : row - 1) * cols;
        const down = (row === lastRow ? row : row + 1) * cols;
        const base = row * cols;
        for (let col = 0; col < cols; col++) {
          const index = base + col;
          const left = base + (col === 0 ? col : col - 1);
          const right = base + (col === lastCol ? col : col + 1);
          const height = heights[index];
          const laplacian = heights[left] + heights[right] + heights[up + col] + heights[down + col] - 4 * height;
          const velocity = (height - previousHeights[index]) * WAVE_FRICTION;
          const next = (height + velocity + WAVE_SPEED * laplacian) * WAVE_DECAY;
          previousHeights[index] = next;
          const charge = Math.min(1, Math.max(0, next));
          charges[index] = charge;
          if (charge > peak) peak = charge;
        }
      }
      const swap = heights;
      heights = previousHeights;
      previousHeights = swap;
      return peak;
    };

    const updateCharges = deltaSeconds => {
      if (!chargesActive) return false;
      simulationBacklog = Math.min(simulationBacklog + deltaSeconds, SIMULATION_STEP * 4);
      let peak = 1;
      while (simulationBacklog >= SIMULATION_STEP) {
        simulationBacklog -= SIMULATION_STEP;
        peak = stepRipples();
      }
      if (peak < SETTLED_THRESHOLD) {
        heights.fill(0);
        previousHeights.fill(0);
        charges.fill(0);
        chargesActive = false;
      }
      uploadCharges();
      return chargesActive;
    };

    const isAnimating = () => {
      const settings = settingsRef.current;
      return visible && !document.hidden && !settings.paused && settings.speed > 0 && !reduceMotion.matches;
    };

    const render = now => {
      frameId = 0;
      if (disposed) return;
      const settings = settingsRef.current;
      const deltaSeconds = lastFrameTime ? Math.min(0.1, (now - lastFrameTime) / 1000) : 0;
      lastFrameTime = now;
      const animating = isAnimating();
      if (animating) {
        time += deltaSeconds * TIME_RATE * settings.speed;
        const angle = (settings.direction * Math.PI) / 180;
        const distance = settings.flow * cellPx * deltaSeconds;
        drift = [drift[0] + Math.cos(angle) * distance, drift[1] + Math.sin(angle) * distance];
      }
      const hovering = visible && !document.hidden && updateCharges(deltaSeconds);
      if (introArmed) {
        introArmed = false;
        introStart = now;
        introProgress = 0;
      }
      const introPlaying = introProgress < INTRO_END;
      if (introPlaying) {
        introProgress = Math.min(INTRO_END, ((now - introStart) / 1000 / settings.introDuration) * INTRO_END);
      }

      uniforms.uPlacement.value = [gridOrigin[0], gridOrigin[1], rows, introProgress];
      uniforms.uField.value = [
        NOISE_CELLS * cellPx * settings.scale,
        0.5 - (settings.brightness - 0.5) * 0.4,
        2.8 * settings.contrast,
        time
      ];
      uniforms.uMotion.value = [drift[0], drift[1], 0, settings.fade];

      renderer.render({ scene: mesh });

      if (!presented) {
        presented = true;
        setReady(true);
      }
      if (animating || hovering || introPlaying) {
        frameId = requestAnimationFrame(render);
      } else {
        lastFrameTime = 0;
      }
    };

    const wake = () => {
      if (disposed || frameId) return;
      frameId = requestAnimationFrame(render);
    };
    wakeRef.current = wake;

    const applySettings = () => {
      if (disposed) return;
      const settings = settingsRef.current;
      configureGrid();
      uniforms.uGrid.value = [
        cellPx,
        Math.min(1, Math.max(0.1, settings.dotSize)),
        SHAPE_MODES[settings.shapes] ?? 2,
        cols
      ];
      uniforms.uColor.value = parseColor(settings.color, '#929292');
      uniforms.uHoverColor.value = parseColor(settings.hoverColor, '#10b981');
      uniforms.uBackground.value = parseColor(settings.backgroundColor, '#f7f7f5');

      if (settings.intro !== lastIntro) {
        lastIntro = settings.intro;
        if (settings.intro && !reduceMotion.matches) introArmed = true;
      }
      if (!settings.interactive && chargesActive) {
        heights.fill(0);
        previousHeights.fill(0);
        charges.fill(0);
        chargesActive = false;
        uploadCharges();
      }
      wake();
    };
    applySettingsRef.current = applySettings;

    replayRef.current = () => {
      if (disposed || !settingsRef.current.intro || reduceMotion.matches) return;
      introArmed = true;
      wake();
    };

    const resize = () => {
      if (disposed) return;
      bounds = null;
      const width = Math.max(1, root.clientWidth);
      const height = Math.max(1, root.clientHeight);
      renderer.setSize(width, height);
      uniforms.uResolution.value = [canvas.width, canvas.height];
      applySettings();
    };

    const splash = (x, y, strength) => {
      const settings = settingsRef.current;
      const dpr = renderer.dpr;
      const sigma = Math.max(0.5, ((settings.splashRadius * dpr) / cellPx) * 0.5);
      const reach = Math.ceil(sigma * 2.5);
      const centerCol = (x * dpr - gridOrigin[0]) / cellPx - 0.5;
      const centerRow = (y * dpr - gridOrigin[1]) / cellPx - 0.5;
      const minRow = Math.max(0, Math.floor(centerRow - reach));
      const maxRow = Math.min(rows - 1, Math.ceil(centerRow + reach));
      const minCol = Math.max(0, Math.floor(centerCol - reach));
      const maxCol = Math.min(cols - 1, Math.ceil(centerCol + reach));
      for (let row = minRow; row <= maxRow; row++) {
        const dy = row - centerRow;
        for (let col = minCol; col <= maxCol; col++) {
          const dx = col - centerCol;
          const bump = strength * Math.exp(-(dx * dx + dy * dy) / (2 * sigma * sigma));
          const index = row * cols + col;
          heights[index] = Math.min(1.2, heights[index] + bump);
        }
      }
      chargesActive = true;
    };

    const handlePointerMove = event => {
      if (!settingsRef.current.interactive) return;
      if (!bounds) bounds = root.getBoundingClientRect();
      const now = performance.now();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const inside = x >= 0 && y >= 0 && x <= bounds.width && y <= bounds.height;
      if (inside) {
        const elapsed = pointer.inside ? Math.max(8, now - pointer.at) : 16;
        const travelled = pointer.inside ? Math.hypot(x - pointer.x, y - pointer.y) : 0;
        const moveSpeed = (travelled / elapsed) * 1000;
        splash(x, y, Math.min(1, 0.28 + moveSpeed * 0.0007) * settingsRef.current.splashStrength);
        wake();
      }
      pointer.x = x;
      pointer.y = y;
      pointer.at = now;
      pointer.inside = inside;
    };

    const invalidateBounds = () => {
      bounds = null;
    };
    const handleWake = () => wake();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);
    const visibilityObserver = new IntersectionObserver(
      entries => {
        visible = entries.some(entry => entry.isIntersecting);
        if (visible) wake();
      },
      { threshold: 0 }
    );
    visibilityObserver.observe(root);

    document.addEventListener('visibilitychange', handleWake);
    reduceMotion.addEventListener('change', handleWake);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', invalidateBounds, { capture: true, passive: true });

    resize();

    return () => {
      disposed = true;
      wakeRef.current = () => {};
      applySettingsRef.current = () => {};
      replayRef.current = () => {};
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', handleWake);
      reduceMotion.removeEventListener('change', handleWake);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', invalidateBounds, { capture: true });
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`shape-waves ${className}`.trim()}
      data-ready={ready}
      style={{ backgroundColor }}
      aria-hidden="true"
    />
  );
}
