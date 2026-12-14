import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useSpring } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];

/* Smooth-scroll helper (works with Lenis if it's running) */
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}

/* Fade + rise on scroll */
export function Reveal({ children, delay = 0, y = 40, className = "", as = "div" }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </M>
  );
}

/* Word-by-word masked reveal for big headings.
   The parent watches the viewport (children are clipped, so they can't). */
export function SplitWords({ text, className = "", delay = 0, stagger = 0.06, italic = [] }) {
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delayChildren: delay, staggerChildren: stagger }}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${italic.includes(i) ? "font-serif italic font-normal text-lime" : ""}`}
            variants={{ hidden: { y: "110%", rotate: 4 }, show: { y: "0%", rotate: 0 } }}
            transition={{ duration: 0.9, ease }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/* Small mono section label: ( 01 ) — ABOUT */
export function SectionLabel({ no, children }) {
  return (
    <Reveal className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-muted">
      <span className="text-lime">({no})</span>
      <span className="h-px w-10 bg-line" />
      {children}
    </Reveal>
  );
}

/* Element that gently follows the cursor (for buttons) */
export function Magnetic({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.3 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ x: sx, y: sy }} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
}

/* Animated number counter */
export function Counter({ to, duration = 2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const from = to > 1000 ? to - 26 : 0; // years count up from a nearby value
  const [val, setVal] = useState(typeof to === "number" ? from : to);
  useEffect(() => {
    if (!inView || typeof to !== "number") return;
    const c = animate(from, to, { duration, ease, onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, from, duration]);
  return <span ref={ref}>{val}</span>;
}

/* Card that tracks mouse for the lime border glow (see .glow-card in CSS) */
export function GlowCard({ children, className = "", ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={onMove} className={`glow-card ${className}`} {...rest}>
      {children}
    </div>
  );
}

/* Image that zooms out of a clipped mask when it scrolls into view */
export function RevealImage({ src, alt, className = "", imgClassName = "" }) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: "inset(18% 12% 18% 12% round 28px)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.3, ease }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover ${imgClassName}`}
        initial={{ scale: 1.35 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.6, ease }}
      />
    </motion.div>
  );
}
