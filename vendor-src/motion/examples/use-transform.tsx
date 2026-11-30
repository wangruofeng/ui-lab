import { motion, useMotionValue, useTransform } from "motion/react";

export default function SwipeMark() {
  const displacement = useMotionValue(0);
  const tint = useTransform(displacement, [-85, 0, 85], ["#944961", "#454761", "#358575"]);
  const check = useTransform(displacement, [3, 80], [0, 1]);
  const slash = useTransform(displacement, [-42, -3], [1, 0]);
  const backslash = useTransform(displacement, [-80, -42], [1, 0]);
  return (
    <motion.div style={{ backgroundColor: tint, width: "min(82vw, 380px)", height: 160,
      backgroundImage: "linear-gradient(60deg, transparent, #ffffff20)", borderRadius: 22, display: "grid", placeItems: "center" }}>
      <motion.div drag="x" dragSnapToOrigin dragConstraints={{ left: -85, right: 85 }}
        style={{ x: displacement, borderRadius: 16, background: "white", padding: 14, cursor: "grab", touchAction: "none" }}>
        <svg width="45" height="45" viewBox="0 0 40 40" fill="none" strokeWidth="3" strokeLinecap="round">
          <motion.path d="M7 21l8 8 18-20" stroke="#14785e" style={{ pathLength: check, opacity: check }} />
          <motion.path d="M10 10l20 20" stroke="#ad3b60" style={{ pathLength: slash, opacity: slash }} />
          <motion.path d="M30 10L10 30" stroke="#ad3b60" style={{ pathLength: backslash, opacity: backslash }} />
        </svg>
      </motion.div>
    </motion.div>
  );
}
