import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const TAU = Math.PI * 2;
const normalize = (v) => {
  const length = Math.hypot(...v);
  return v.map((n) => n / length);
};
const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const center = (t) => [
  (1 + 0.28 * Math.cos(3 * t)) * Math.cos(2 * t),
  (1 + 0.28 * Math.cos(3 * t)) * Math.sin(2 * t),
  0.44 * Math.sin(3 * t),
];

// A shaded trefoil surface: interconnected paths become one continuous system.
// Geometry is generated once; projection and lighting run outside React.
export default function NeuralCore({ paused = false }) {
  const canvasRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const phase = useRef(0.6);
  const reduced = useReducedMotion();
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const mobile = matchMedia("(max-width: 600px)").matches;
    const segments = mobile ? 88 : 144,
      sides = mobile ? 22 : 36;
    const vertices = [];
    for (let i = 0; i < segments; i++) {
      const t = (i / segments) * TAU,
        c = center(t),
        next = center(t + 0.001);
      const tangent = normalize(next.map((v, k) => v - c[k]));
      const n = normalize(cross(tangent, [0, 0, 1])),
        b = cross(tangent, n);
      for (let j = 0; j < sides; j++) {
        const v = (j / sides) * TAU;
        const normal = n.map(
          (value, k) => Math.cos(v) * value + Math.sin(v) * b[k],
        );
        vertices.push({
          p: c.map((value, k) => value + 0.24 * normal[k]),
          n: normal,
        });
      }
    }
    const faces = [];
    for (let i = 0; i < segments; i++)
      for (let j = 0; j < sides; j++)
        faces.push([
          i * sides + j,
          ((i + 1) % segments) * sides + j,
          ((i + 1) % segments) * sides + ((j + 1) % sides),
          i * sides + ((j + 1) % sides),
        ]);
    let width = 0,
      height = 0,
      frame = 0,
      last = 0,
      visible = false,
      smoothX = 0,
      smoothY = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const yaw = phase.current * 0.58 + smoothX * 0.6,
        pitch = 0.65 + Math.sin(phase.current * 0.4) * 0.22 + smoothY * 0.45,
        roll = -0.3;
      const rotate = ([x, y, z]) => {
        const a = x * Math.cos(yaw) + z * Math.sin(yaw),
          c = z * Math.cos(yaw) - x * Math.sin(yaw);
        const b = y * Math.cos(pitch) - c * Math.sin(pitch),
          d = y * Math.sin(pitch) + c * Math.cos(pitch);
        return [
          a * Math.cos(roll) - b * Math.sin(roll),
          a * Math.sin(roll) + b * Math.cos(roll),
          d,
        ];
      };
      const size = Math.min(width, height) * 0.285;
      const projected = vertices.map((vertex) => {
        const p = rotate(vertex.p),
          n = rotate(vertex.n),
          scale = 5 / (5 - p[2]);
        return {
          x: width * 0.5 + p[0] * size * scale,
          y: height * 0.5 + p[1] * size * scale,
          z: p[2],
          n,
        };
      });
      const sorted = faces
        .map((ids) => ({
          ids,
          z: ids.reduce((sum, id) => sum + projected[id].z, 0) / 4,
        }))
        .sort((a, b) => a.z - b.z);
      for (const face of sorted) {
        const p = face.ids.map((id) => projected[id]);
        const n = normalize(
          [0, 1, 2].map((k) => p.reduce((sum, v) => sum + v.n[k], 0) / 4),
        );
        const diffuse = Math.max(0, n[0] * -0.35 + n[1] * -0.55 + n[2] * 0.76);
        const spec = Math.pow(
          Math.max(0, n[0] * -0.18 + n[1] * -0.3 + n[2] * 0.936),
          26,
        );
        const edge = Math.pow(1 - Math.abs(n[2]), 3) * 23;
        const r = Math.min(255, 55 + diffuse * 178 + spec * 160 + edge),
          g = Math.min(240, 18 + diffuse * 64 + spec * 180 + edge),
          b = Math.min(220, 9 + diffuse * 28 + spec * 160 + edge);
        const color = `rgb(${r | 0},${g | 0},${b | 0})`;
        ctx.fillStyle = color;
        ctx.strokeStyle = color;
        ctx.lineWidth = 0.55;
        ctx.beginPath();
        p.forEach((v, i) => (i ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y)));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    };
    const tick = (now) => {
      if (now - last >= 33) {
        const delta = Math.min(now - last, 60);
        last = now;
        phase.current += delta * 0.00022;
        smoothX += (pointer.current.x - smoothX) * 0.08;
        smoothY += (pointer.current.y - smoothY) * 0.08;
        draw();
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && !paused && !reduced) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else draw();
    };
    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize.observe(canvas);
    observer.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused, reduced]);
  return (
    <canvas
      ref={canvasRef}
      className="sculpture-canvas"
      role="img"
      aria-label="An interactive rotating copper trefoil, three connected paths forming one continuous system"
      onPointerMove={(e) => {
        if (reduced || paused || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: (e.clientX - r.left) / r.width - 0.5,
          y: (e.clientY - r.top) / r.height - 0.5,
        };
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
    />
  );
}
