import { motion } from "motion/react";
import { useState } from "react";
import { english } from "../locale";

export default function SlidingSwitch() {
  const [enabled, setEnabled] = useState(false);
  return (
    <button type="button" role="switch" aria-checked={enabled} aria-label={english ? "Preview" : "预览"}
      onClick={() => setEnabled(!enabled)}
      style={{ width: 122, padding: 6, display: "flex", borderRadius: 40,
        justifyContent: enabled ? "flex-end" : "flex-start", background: enabled ? "#8654d6" : "#5d456e" }}>
      <motion.span layout transition={{ type: "spring", stiffness: 420, damping: 20 }}
        style={{ background: "#fcf8ff", width: 42, height: 42, borderRadius: "50%" }} />
    </button>
  );
}
