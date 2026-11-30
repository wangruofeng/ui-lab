import { useScroll } from "motion/react";
import { useRef } from "react";
import { ScrollRing } from "./scroll-ring";

function ReadingCard({ index }: { index: number }) {
  const card = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: card, offset: ["end end", "start start"] });
  return (
    <article ref={card} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20,
      margin: "30vh auto", maxWidth: 360, height: "min(45vh, 210px)" }}>
      <ScrollRing progress={scrollYProgress} />
      <span style={{ width: "min(52vw, 200px)", height: "100%", border: "2px dashed #94c9c3",
        borderRadius: 14, display: "grid", placeItems: "center", color: "#b4dfd8",
        font: "500 42px system-ui" }}>{index + 1}</span>
    </article>
  );
}

export default function CardProgress() {
  return (
    <div style={{ paddingBlock: "15vh" }}>
      {Array.from({ length: 8 }, (_, index) => <ReadingCard key={index} index={index} />)}
    </div>
  );
}
