import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { english } from "../locale";

export default function ExitComparison() {
  const [alternate, change] = useState(false);
  return (
    <div style={{ width: "min(92vw, 460px)", color: "#fff", textAlign: "center" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: 5 }}>
        {(["sync", "wait", "popLayout"] as const).map(mode => (
          <div key={mode} style={{ background: "#212c30", borderRadius: 12, padding: "14px 2px" }}>
            <span>{mode}</span>
            <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center", height: 80 }}>
              <AnimatePresence mode={mode} initial={false}>
                <motion.span key={String(alternate)} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.42 }}
                  style={{ color: alternate ? "#a0d4ed" : "#f3ba8c", fontSize: 32 }}>{alternate ? "●" : "◆"}</motion.span>
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
      <button type="button" style={{ marginTop: 18, padding: "8px 20px", borderRadius: 16, background: "#e9eef1", color: "#25303c" }}
        onClick={() => change(!alternate)}>{english ? "Switch" : "切换"}</button>
    </div>
  );
}
