import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";
import { ease } from "./ui";

const words = ["Design", "Develop", "Research", "Riyad"];

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const [word, setWord] = useState(0);

  useEffect(() => {
    const c = animate(0, 100, {
      duration: 2.2,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setTimeout(onDone, 250),
    });
    const t = setInterval(() => setWord((w) => Math.min(w + 1, words.length - 1)), 550);
    return () => { c.stop(); clearInterval(t); };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 md:p-10"
      exit={{ y: "-100%" }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex justify-between font-mono text-xs uppercase tracking-[0.25em] text-muted">
        <span>Portfolio ©2026</span>
        <span>Dhaka, BD</span>
      </div>

      <div className="overflow-hidden">
        <motion.h2
          key={word}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="font-display text-6xl font-semibold tracking-tight md:text-8xl"
        >
          {word === words.length - 1 ? (
            <span className="font-serif font-normal italic text-lime">{words[word]}.</span>
          ) : (
            words[word]
          )}
        </motion.h2>
      </div>

      <div>
        <div className="mb-4 flex items-end justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">Loading experience</span>
          <span className="font-display text-7xl font-bold tabular-nums md:text-9xl">
            {count}
            <span className="text-lime">%</span>
          </span>
        </div>
        <div className="h-px w-full bg-line">
          <div className="h-px bg-lime transition-[width] duration-75" style={{ width: `${count}%` }} />
        </div>
      </div>
    </motion.div>
  );
}
