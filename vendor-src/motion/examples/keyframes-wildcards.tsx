import { motion } from "motion/react";

export default function HoverGrowth() {
  const grow = { scale: [null, 1.08, 1.6], transition: { duration: 0.95, times: [0, 0.55, 1] } };
  return (
    <motion.div tabIndex={0} animate={{ scale: 1 }} whileHover={grow} whileFocus={grow}
      style={{ width: 82, height: 82, borderRadius: 19, background: "#6ce4e3",
        boxShadow: "inset 0 0 0 2px #ccffff70" }} />
  );
}
