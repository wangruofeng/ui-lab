import { motion, useReducedMotion, useSpring } from "motion/react";

export default function SpringCursor() {
  const reduced = useReducedMotion();
  const spring = { stiffness: 160, damping: 10, mass: 0.7 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  return (
    <div onPointerMove={event => {
      const rect = event.currentTarget.getBoundingClientRect();
      const left = event.clientX - rect.left - rect.width / 2;
      const top = event.clientY - rect.top - rect.height / 2;
      if (reduced) {
        x.jump(left);
        y.jump(top);
      } else {
        x.set(left);
        y.set(top);
      }
    }} style={{ height: "100vh", width: "100%", display: "grid", placeItems: "center", touchAction: "none" }}>
      <motion.span style={{ x, y, width: 36, height: 36, borderRadius: "50%", background: "#92e6df",
        boxShadow: "0 0 0 6px #92e6df24", pointerEvents: "none" }} />
    </div>
  );
}
