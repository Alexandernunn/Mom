import { useEffect, useRef, useCallback } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";

const vertex = /* glsl */ `
  attribute vec2 position;
  attribute vec2 uv;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2  uResolution;
  uniform vec2  uMouse;
  uniform float uReveal;
  uniform bool  uPause;
  uniform bool  uMouseReact;

  uniform vec3  uTint;
  uniform float uBrightness;
  uniform vec2  uGridMul;
  uniform float uDigitSize;
  uniform float uTimeScale;
  uniform float uScanlineIntensity;
  uniform float uFlickerAmount;
  uniform float uNoiseAmp;
  uniform float uChromaticAberration;
  uniform float uDither;
  uniform float uMouseStrength;
  uniform float uCurvature;
  uniform float uGlitchAmount;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float hash1(float n) {
    return fract(sin(n) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  vec2 crtCurve(vec2 uv, float k) {
    uv = uv * 2.0 - 1.0;
    uv.x *= 1.0 + k * uv.y * uv.y;
    uv.y *= 1.0 + k * uv.x * uv.x;
    return (uv + 1.0) * 0.5;
  }

  void main() {
    vec2 uv = vUv;

    uv = crtCurve(uv, uCurvature);

    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
      gl_FragColor = vec4(0.0);
      return;
    }

    float t = uTime * uTimeScale;

    if (uMouseReact) {
      vec2 mouseOffset = (uMouse - 0.5) * uMouseStrength * 0.04;
      uv += mouseOffset * (1.0 - length(uv - 0.5));
    }

    vec2 glitchUv = uv;
    float glitchVal = 0.0;
    if (uGlitchAmount > 0.0) {
      float bandNoise = hash(vec2(floor(uv.y * 55.0), floor(t * 4.5)));
      float isBand = step(1.0 - uGlitchAmount * 0.5, bandNoise);
      float shift = (hash(vec2(floor(t * 7.0), floor(uv.y * 28.0))) - 0.5)
                    * 0.025 * uGlitchAmount;
      glitchUv.x += shift * isBand;
      glitchVal = isBand * uGlitchAmount;
    }

    vec2 cellSize = vec2(uDigitSize) * uGridMul;
    vec2 screenUv = glitchUv * uResolution;
    vec2 cellIdx  = floor(screenUv / cellSize);
    vec2 cellLocal = fract(screenUv / cellSize);

    float charSeed  = hash(cellIdx + floor(t * 3.5));
    float isActive  = step(0.45, hash(cellIdx + 0.27));
    float charFlick = step(0.72, hash(cellIdx + floor(t * 9.0 + charSeed)));
    float stroke    = step(0.1, cellLocal.x) * step(cellLocal.x, 0.9)
                    * step(0.1, cellLocal.y) * step(cellLocal.y, 0.9)
                    * clamp(step(0.38 + charSeed * 0.22, cellLocal.x)
                          + step(0.55 + charSeed * 0.15, cellLocal.y), 0.0, 1.0);
    float termChar  = isActive * stroke * (1.0 - charFlick * 0.45);

    float scanline  = pow(sin(glitchUv.y * 240.0) * 0.5 + 0.5, 0.45);
    scanline        = mix(1.0, scanline, uScanlineIntensity);

    float flicker   = 1.0 - uFlickerAmount * hash1(floor(t * 17.0));

    float n1 = noise(glitchUv * 4.5 + t * 0.07);
    float n2 = noise(glitchUv * 10.0 - t * 0.04);
    float baseNoise = mix(n1, n2, 0.4) * uNoiseAmp;

    float signal = clamp(baseNoise * 0.5 + termChar * 0.6 + 0.05, 0.0, 1.0);

    float edgeFade =
      smoothstep(0.0, 0.06, uv.x) * smoothstep(1.0, 0.94, uv.x) *
      smoothstep(0.0, 0.05, uv.y) * smoothstep(1.0, 0.95, uv.y);

    float revealMask = smoothstep(uv.y - 0.04, uv.y + 0.04, smoothstep(0.0, 1.0, uReveal));

    float brightness = signal * scanline * flicker * edgeFade * revealMask * uBrightness;

    vec3 color = uTint * brightness;

    if (uChromaticAberration > 0.0) {
      float ca = uChromaticAberration * 0.004;
      color.r += uTint.r * noise(glitchUv * 7.0 + t * 1.2) * ca * brightness;
      color.b += uTint.b * noise(glitchUv * 7.0 - t * 0.8) * ca * brightness;
    }

    color.r += glitchVal * 0.05 * hash1(t * 22.0 + uv.y * 80.0);

    if (uDither > 0.0) {
      vec2 dc = fract(gl_FragCoord.xy * 0.5);
      float dm = dc.x < 0.5 ? (dc.y < 0.5 ? 0.0 : 0.75) : (dc.y < 0.5 ? 0.5 : 0.25);
      color += uDither * (dm - 0.375) * 0.025;
    }

    float alpha = clamp(brightness * 1.15, 0.0, 0.9);
    gl_FragColor = vec4(color, alpha);
  }
`;

export interface FaultyTerminalBackgroundProps {
  tint?: string | [number, number, number];
  brightness?: number;
  gridMul?: [number, number] | number;
  digitSize?: number;
  timeScale?: number;
  scanlineIntensity?: number;
  flickerAmount?: number;
  noiseAmp?: number;
  chromaticAberration?: number;
  dither?: number;
  mouseStrength?: number;
  curvature?: number;
  glitchAmount?: number;
  pageLoadAnimation?: boolean;
  pause?: boolean;
  mouseReact?: boolean;
  className?: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const expand = clean.length === 3
    ? clean.split("").map((c) => c + c).join("")
    : clean;
  return [
    parseInt(expand.substring(0, 2), 16) / 255,
    parseInt(expand.substring(2, 4), 16) / 255,
    parseInt(expand.substring(4, 6), 16) / 255,
  ];
}

function resolveGridMul(v: [number, number] | number): [number, number] {
  return Array.isArray(v) ? v : [v, v];
}

export function FaultyTerminalBackground({
  tint = "#1a6b8a",
  brightness = 1.0,
  gridMul = [1.0, 1.0],
  digitSize = 14,
  timeScale = 1.0,
  scanlineIntensity = 0.6,
  flickerAmount = 0.03,
  noiseAmp = 0.4,
  chromaticAberration = 0.3,
  dither = 0.5,
  mouseStrength = 1.0,
  curvature = 0.06,
  glitchAmount = 0.15,
  pageLoadAnimation = true,
  pause = false,
  mouseReact = true,
  className = "",
}: FaultyTerminalBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const revealRef = useRef<number>(pageLoadAnimation ? 0 : 1);
  const pauseRef = useRef<boolean>(pause);

  useEffect(() => {
    pauseRef.current = pause;
  }, [pause]);

  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!mouseReact) return;
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    mouseRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: 1.0 - (e.clientY - rect.top) / rect.height,
    };
  }, [mouseReact]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        alpha: true,
        premultipliedAlpha: false,
        antialias: false,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
      });
    } catch (e) {
      console.warn("FaultyTerminalBackground: WebGL init failed", e);
      return;
    }

    const gl = renderer.gl;
    if (!gl) {
      console.warn("FaultyTerminalBackground: No WebGL context");
      return;
    }

    const canvas = gl.canvas as HTMLCanvasElement;
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;";
    container.appendChild(canvas);

    const tintRgb: [number, number, number] =
      typeof tint === "string" ? hexToRgb(tint) : tint;
    const [gmx, gmy] = resolveGridMul(gridMul);

    const geometry = new Triangle(gl);

    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime:                { value: 0 },
        uResolution:          { value: [container.clientWidth, container.clientHeight] },
        uMouse:               { value: [0.5, 0.5] },
        uReveal:              { value: revealRef.current },
        uPause:               { value: false },
        uMouseReact:          { value: mouseReact },
        uTint:                { value: tintRgb },
        uBrightness:          { value: brightness },
        uGridMul:             { value: [gmx, gmy] },
        uDigitSize:           { value: digitSize },
        uTimeScale:           { value: timeScale },
        uScanlineIntensity:   { value: scanlineIntensity },
        uFlickerAmount:       { value: flickerAmount },
        uNoiseAmp:            { value: noiseAmp },
        uChromaticAberration: { value: chromaticAberration },
        uDither:              { value: dither },
        uMouseStrength:       { value: mouseStrength },
        uCurvature:           { value: curvature },
        uGlitchAmount:        { value: glitchAmount },
      },
      transparent: true,
    });

    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      program.uniforms.uResolution.value = [w, h];
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    window.addEventListener("mousemove", onMouseMove);

    const startTime = performance.now();
    let lastTime = startTime;

    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);

      const now = performance.now();
      if (pauseRef.current) {
        lastTime = now;
        return;
      }

      const elapsed = (now - startTime) / 1000;

      program.uniforms.uTime.value = elapsed;
      program.uniforms.uMouse.value = [mouseRef.current.x, mouseRef.current.y];
      program.uniforms.uPause.value = false;
      program.uniforms.uMouseReact.value = mouseReact;

      if (pageLoadAnimation && revealRef.current < 1) {
        revealRef.current = Math.min(1, revealRef.current + 0.007);
        program.uniforms.uReveal.value = revealRef.current;
      }

      renderer.render({ scene: mesh });
      lastTime = now;
    };
    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMouseMove);
      ro.disconnect();
      if (canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    };
  }, [
    tint, brightness, gridMul, digitSize, timeScale, scanlineIntensity,
    flickerAmount, noiseAmp, chromaticAberration, dither, mouseStrength,
    curvature, glitchAmount, pageLoadAnimation, mouseReact, onMouseMove,
  ]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{ pointerEvents: "none" }}
    />
  );
}
