import { useEffect, useState } from "react";
import {
  motion as Motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

export default function MotionCursor() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const rawX = useMotionValue(-100),
    rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 450, damping: 35 });
  const y = useSpring(rawY, { stiffness: 450, damping: 35 });
  useEffect(() => {
    if (reduced) return;
    const media = matchMedia("(hover: hover) and (pointer: fine)");
    const move = (event) => {
      if (!media.matches || event.pointerType !== "mouse") return;
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);
      setInteractive(Boolean(event.target.closest("a, button, summary")));
    };
    const hide = () => setVisible(false);
    const leave = (event) => {
      if (!event.relatedTarget) hide();
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", leave);
    window.addEventListener("blur", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", hide);
    };
  }, [reduced, rawX, rawY]);
  if (reduced) return null;
  return (
    <Motion.div
      className="motion-cursor"
      aria-hidden="true"
      style={{ x, y }}
      animate={{ opacity: visible ? 1 : 0, scale: interactive ? 2.1 : 1 }}
      transition={{ duration: 0.2 }}
    />
  );
}
