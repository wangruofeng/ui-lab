import { motion, useTransform, type MotionValue } from "motion/react";

export function ScrollRing({ progress }: { progress: MotionValue<number> }) {
  const background = useTransform(progress, fraction =>
    `conic-gradient(#a8e7de ${Math.max(0, Math.min(1, fraction)) * 360}deg, #405352 0)`);
  return (
    <motion.span aria-hidden="true" style={{ background, display: "grid", placeItems: "center",
      width: 42, height: 42, borderRadius: "50%" }}>
      <span style={{ width: 34, height: 34, background: "#0b1012", borderRadius: "inherit" }} />
    </motion.span>
  );
}
