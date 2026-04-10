import { useEffect, useRef, useCallback, RefObject } from "react";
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
  uniform vec3  uColor;
  uniform float uSpeed;
  uniform float uScale;
  uniform float uOpacity;
  uniform vec2  uDirection;
  uniform bool  uMouseInteractive;

  varying vec2 vUv;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 0.142857142857;
    vec3  ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  void main() {
    vec2 uv = vUv;

    float aspect = uResolution.x / uResolution.y;
    vec2 st = uv;
    st.x *= aspect;

    float t = uTime * uSpeed;
    vec2 drift = uDirection * t * 0.15;

    vec2 mouseDelta = vec2(0.0);
    if (uMouseInteractive) {
      vec2 m = uMouse;
      m.x *= aspect;
      mouseDelta = (m - vec2(0.5 * aspect, 0.5)) * 0.12;
    }

    vec2 coord = (st + drift + mouseDelta) * uScale;

    float n1 = snoise(vec3(coord * 1.0,        t * 0.30));
    float n2 = snoise(vec3(coord * 1.8 + 3.7,  t * 0.20));
    float n3 = snoise(vec3(coord * 0.6 - 1.3,  t * 0.15));

    float plasma = n1 * 0.50
                 + n2 * 0.30
                 + n3 * 0.20;

    plasma = plasma * 0.5 + 0.5;

    float brightness = smoothstep(0.25, 0.85, plasma);

    vec3 col = uColor * brightness;

    float alpha = brightness * uOpacity;

    gl_FragColor = vec4(col, alpha);
  }
`;

export interface PlasmaProps {
  color?: string | [number, number, number];
  speed?: number;
  direction?: [number, number];
  scale?: number;
  opacity?: number;
  mouseInteractive?: boolean;
  /** Optional ref to the element that should capture mouse events.
   *  Attach this to the section wrapper so that mouse movement over
   *  foreground content (text, images) still drives the plasma parallax. */
  trackingRef?: RefObject<HTMLElement>;
  className?: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const expand =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  return [
    parseInt(expand.substring(0, 2), 16) / 255,
    parseInt(expand.substring(2, 4), 16) / 255,
    parseInt(expand.substring(4, 6), 16) / 255,
  ];
}

export function Plasma({
  color = "#C9A24D",
  speed = 1.0,
  direction = [1, 0],
  scale = 1.5,
  opacity = 0.18,
  mouseInteractive = true,
  trackingRef,
  className = "",
}: PlasmaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!mouseInteractive) return;
      const trackEl = trackingRef?.current ?? containerRef.current;
      if (!trackEl) return;
      const rect = trackEl.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: 1.0 - (e.clientY - rect.top) / rect.height,
      };
    },
    [mouseInteractive, trackingRef]
  );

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
      console.warn("Plasma: WebGL init failed", e);
      return;
    }

    const gl = renderer.gl;
    if (!gl) {
      console.warn("Plasma: No WebGL context");
      return;
    }

    const canvas = gl.canvas as HTMLCanvasElement;
    canvas.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;";
    container.appendChild(canvas);

    const colorRgb: [number, number, number] =
      typeof color === "string" ? hexToRgb(color) : color;

    const geometry = new Triangle(gl);

    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime:             { value: 0 },
        uResolution:       { value: [container.clientWidth, container.clientHeight] },
        uMouse:            { value: [0.5, 0.5] },
        uColor:            { value: colorRgb },
        uSpeed:            { value: speed },
        uScale:            { value: scale },
        uOpacity:          { value: opacity },
        uDirection:        { value: direction },
        uMouseInteractive: { value: mouseInteractive },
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

    const trackEl: HTMLElement =
      (trackingRef?.current ?? container.parentElement ?? container);
    if (mouseInteractive) {
      trackEl.addEventListener("mousemove", onMouseMove as EventListener);
    }

    const startTime = performance.now();

    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      const elapsed = (performance.now() - startTime) / 1000;
      program.uniforms.uTime.value = elapsed;
      program.uniforms.uMouse.value = [mouseRef.current.x, mouseRef.current.y];
      program.uniforms.uMouseInteractive.value = mouseInteractive;
      renderer.render({ scene: mesh });
    };
    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      if (mouseInteractive) {
        trackEl.removeEventListener("mousemove", onMouseMove as EventListener);
      }
      ro.disconnect();
      if (canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    };
  }, [color, speed, direction, scale, opacity, mouseInteractive, trackingRef, onMouseMove]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{ pointerEvents: "none" }}
    />
  );
}
