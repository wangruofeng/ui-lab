import { motion } from "motion/react";
import { useRef } from "react";

export default function DragBounds() {
  const fence = useRef<HTMLDivElement>(null);
  return (
    <div ref={fence} style={{ width: "min(76vw, 320px)", height: "min(65vh, 235px)",
      border: "1px dashed #e99ac6", borderRadius: 20, background: "#402636" }}>
      <motion.div drag dragConstraints={fence} dragElastic={0.28} whileDrag={{ scale: 1.05 }}
        style={{ width: 62, height: 62, background: "#f568a9", borderRadius: 15,
          touchAction: "none", cursor: "grab" }} />
    </div>
  );
}
