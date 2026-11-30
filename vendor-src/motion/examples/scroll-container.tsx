import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { english } from "../locale";
import { ScrollRing } from "./scroll-ring";

const swatches = ["#e794b7", "#aea2e6", "#7fa8f0", "#7acfde", "#9dd5a7", "#e5c186"];

export default function SwatchRail() {
  const viewport = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({ container: viewport });
  const mask = useTransform(scrollXProgress, position => {
    const left = Math.min(1, position * 25) * 24;
    const right = Math.min(1, (1 - position) * 25) * 24;
    return `linear-gradient(to right, transparent, black ${left}px, black calc(100% - ${right}px), transparent)`;
  });
  return (
    <div style={{ width: "min(82vw, 430px)", display: "grid", gap: 18 }}>
      <ScrollRing progress={scrollXProgress} />
      <motion.div ref={viewport} tabIndex={0} aria-label={english ? "Color swatches" : "色块列表"}
        style={{ display: "flex", overflowX: "auto", gap: 10, maskImage: mask }}>
        {swatches.map((color, i) => <span key={color} style={{ flex: "0 0 108px", height: 112,
          borderRadius: 14, background: color, display: "grid", placeItems: "center", color: "#17282f" }}>{i + 1}</span>)}
      </motion.div>
    </div>
  );
}
