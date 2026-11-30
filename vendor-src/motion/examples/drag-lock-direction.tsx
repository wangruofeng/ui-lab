import { motion } from "motion/react";
import { useState } from "react";

export default function AxisGuide() {
  const [axis, setAxis] = useState<"x" | "y" | null>(null);
  return (
    <div style={{ display: "grid", placeItems: "center", width: "min(72vw, 270px)", aspectRatio: 1 }}>
      {(["x", "y"] as const).map(direction => (
        <span key={direction} style={{ gridArea: "1/1", width: "100%", pointerEvents: "none", borderTop: "2px dashed",
          color: axis === direction ? "#ff91c7" : "#58616a", transform: direction === "y" ? "rotate(90deg)" : undefined }} />
      ))}
      <motion.div drag dragDirectionLock dragSnapToOrigin dragMomentum={false}
        onDirectionLock={setAxis} onDragEnd={() => setAxis(null)}
        style={{ gridArea: "1/1", zIndex: 1, width: 54, height: 54, borderRadius: 14, background: "#ef84bc",
          cursor: "grab", touchAction: "none" }} />
    </div>
  );
}
