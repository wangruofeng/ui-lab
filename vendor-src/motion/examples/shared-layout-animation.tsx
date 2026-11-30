import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { english } from "../locale";

const ingredients = [
  { name: english ? "Tomato" : "番茄", icon: "🍅" },
  { name: english ? "Lettuce" : "生菜", icon: "🥬" },
  { name: english ? "Cheese" : "奶酪", icon: "🧀" },
];

export default function IngredientPicker() {
  const [index, select] = useState(0);
  return (
    <div style={{ background: "#f6f2eb", color: "#20262b", width: "min(82vw, 330px)", borderRadius: 16, padding: 8 }}>
      <div style={{ display: "flex" }}>
        {ingredients.map(({ name }, i) => (
          <button key={name} type="button" aria-pressed={i === index} onClick={() => select(i)}
            style={{ flex: 1, position: "relative", background: "none", paddingBlock: 12 }}>
            {name}
            {i === index && <motion.span layoutId="ingredient-line" style={{ position: "absolute", inset: "auto 10% 0",
              height: 3, borderRadius: 4, background: "#7754bc" }} />}
          </button>
        ))}
      </div>
      <div style={{ display: "grid", placeItems: "center", height: 132, fontSize: 54 }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={index} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.16 }}>
            {ingredients[index].icon}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
