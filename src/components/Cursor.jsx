import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target.closest?.("a, button, [data-cursor]");
      setHover(!!t);
      setLabel(t?.dataset?.cursor || "");
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <>
      <motion.div
        className="cursor-ui pointer-events-none fixed left-0 top-0 z-[90] hidden h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime md:block"
        style={{ x, y }}
      />
      <motion.div
        className="cursor-ui pointer-events-none fixed left-0 top-0 z-[89] hidden items-center justify-center rounded-full border border-lime/60 font-mono text-[10px] uppercase tracking-widest text-ink md:flex"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: label ? 86 : hover ? 56 : 34,
          height: label ? 86 : hover ? 56 : 34,
          backgroundColor: label ? "rgba(200,255,61,1)" : hover ? "rgba(200,255,61,0.12)" : "rgba(200,255,61,0)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {label}
      </motion.div>
    </>
  );
}
