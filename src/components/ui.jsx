import { useEffect, useRef, useState } from "react";
import { motion as Motion, useSpring, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];
export function Reveal({ children, delay = 0, y = 44, className = "" }) {
  const reduced = useReducedMotion();
  return (
    <Motion.div
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.85, delay, ease }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}
export const Accent = ({ children }) => (
  <em className="display-accent">{children}</em>
);
export const SectionHeader = ({ index, label, title, aside }) => (
  <div className="section-heading">
    <Reveal>
      <p className="eyebrow section-label">
        <span>{index}</span> / {label}
      </p>
      <h2>{title}</h2>
    </Reveal>
    {aside && (
      <Reveal delay={0.08}>
        <p className="section-aside">{aside}</p>
      </Reveal>
    )}
  </div>
);

export function Magnetic({ children, strength = 0.15, className = "" }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 22 });
  const y = useSpring(0, { stiffness: 220, damping: 22 });
  const move = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  return (
    <Motion.div
      ref={ref}
      style={{ x: reduced ? 0 : x, y: reduced ? 0 : y }}
      onPointerMove={move}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </Motion.div>
  );
}
export function Tilt({ children, className = "" }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 24 });
  const move = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    rotateX.set(-((e.clientY - r.top) / r.height - 0.5) * 9);
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 9);
  };
  return (
    <Motion.div
      className={className}
      style={{
        transformPerspective: 1200,
        rotateX: reduced ? 0 : rotateX,
        rotateY: reduced ? 0 : rotateY,
      }}
      onPointerMove={move}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      {children}
    </Motion.div>
  );
}
const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Tashkent",
  hour: "2-digit",
  minute: "2-digit",
});
export function TashkentTime({ className = "" }) {
  const [time, setTime] = useState(() => timeFormat.format(new Date()));
  useEffect(() => {
    const timer = setInterval(
      () => setTime(timeFormat.format(new Date())),
      15000,
    );
    return () => clearInterval(timer);
  }, []);
  return <span className={className}>{time}</span>;
}
