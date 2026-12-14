import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LuDna, LuFlaskConical, LuLeaf } from "react-icons/lu";
import { research } from "../data";
import { SectionLabel, SplitWords } from "./ui";

function Helix() {
  const rows = 16;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-[10px] py-8">
      {Array.from({ length: rows }).map((_, i) => {
        const t = { duration: 3.2, repeat: Infinity, ease: "linear", delay: -i * 0.18 };
        return (
          <div key={i} className="relative flex h-2 w-40 items-center justify-center">
            <motion.span
              className="absolute h-[2px] w-[80px] rounded bg-gradient-to-r from-lime/40 to-mint/40"
              animate={{ scaleX: [1, 0, 1, 0, 1] }}
              transition={t}
            />
            <motion.span
              className="absolute h-2.5 w-2.5 rounded-full bg-lime shadow-[0_0_12px_rgba(200,255,61,0.8)]"
              animate={{ x: [-40, 0, 40, 0, -40], scale: [1, 0.6, 1, 1.3, 1], opacity: [1, 0.5, 1, 1, 1] }}
              transition={t}
            />
            <motion.span
              className="absolute h-2.5 w-2.5 rounded-full bg-mint shadow-[0_0_12px_rgba(62,230,168,0.8)]"
              animate={{ x: [40, 0, -40, 0, 40], scale: [1, 1.3, 1, 0.6, 1], opacity: [1, 1, 1, 0.5, 1] }}
              transition={t}
            />
          </div>
        );
      })}
    </div>
  );
}

function CorruptionGrid() {
  const levels = [
    { label: "Clean", style: {} },
    { label: "Blur", style: { filter: "blur(3px)" } },
    { label: "Noise", style: { filter: "contrast(1.6) saturate(0.6)" }, noise: true },
    { label: "Low light", style: { filter: "brightness(0.35)" } },
    { label: "Fog", style: { filter: "contrast(0.5) brightness(1.4)" } },
    { label: "Pixelate", style: {}, pixel: true },
  ];
  return (
    <div className="grid h-full grid-cols-3 gap-3 p-6">
      {levels.map((l, i) => (
        <motion.div
          key={l.label}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 * i, duration: 0.6 }}
          className="relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-emerald-900/60 to-lime-900/30"
        >
          <div style={l.style} className={`text-5xl text-lime ${l.pixel ? "[image-rendering:pixelated]" : ""}`}>
            {l.pixel ? (
              <div className="grid grid-cols-4 gap-0.5">
                {Array.from({ length: 16 }).map((_, k) => (
                  <span key={k} className={`h-3 w-3 ${[1, 2, 4, 5, 6, 7, 9, 10, 13].includes(k) ? "bg-lime/80" : "bg-emerald-800/50"}`} />
                ))}
              </div>
            ) : (
              <LuLeaf />
            )}
          </div>
          {l.noise && (
            <div className="absolute inset-0 opacity-40 mix-blend-overlay [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22><filter id=%22n%22><feTurbulence baseFrequency=%221.4%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')]" />
          )}
          <span className="absolute bottom-2 font-mono text-[10px] uppercase tracking-widest text-fg/70">{l.label}</span>
        </motion.div>
      ))}
    </div>
  );
}

function Card({ item, i, total }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, i === total - 1 ? 1 : 0.92]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, i === total - 1 ? 0 : 0.5]);
  const Icon = item.kind === "genomics" ? LuDna : LuFlaskConical;

  return (
    <div ref={ref} className="sticky h-auto" style={{ top: `${96 + i * 28}px` }}>
      <motion.article
        style={{ scale }}
        className="relative grid origin-top overflow-hidden rounded-[32px] border border-line bg-surface md:grid-cols-5"
      >
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-10 bg-ink" />
        <div className="flex flex-col justify-between gap-10 p-8 md:col-span-3 md:p-12">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              <Icon className="text-lime" /> Research {item.no}
            </span>
            <span className="font-display text-6xl font-bold text-white/5">{item.no}</span>
          </div>
          <div>
            <h3 className="font-display text-2xl font-semibold leading-snug tracking-tight md:text-[2rem]">{item.title}</h3>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">
              <span className="font-medium text-fg">Focus — </span>
              {item.focus}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <span key={t} className="rounded-full bg-lime/10 px-3 py-1 font-mono text-xs text-lime">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="min-h-[300px] border-t border-line bg-ink/60 md:col-span-2 md:border-l md:border-t-0">
          {item.kind === "genomics" ? <Helix /> : <CorruptionGrid />}
        </div>
      </motion.article>
    </div>
  );
}

export default function Research() {
  return (
    <section id="research" className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">
      <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
        <div>
          <SectionLabel no="04">Research</SectionLabel>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            <SplitWords text="Machine learning that holds up in the real world." italic={[5, 6, 7]} />
          </h2>
        </div>
        <p className="max-w-md text-muted md:justify-self-end">
          Applied ML research across precision healthcare and computer-vision robustness — from genomic
          feature selection to models that survive messy, real-world images.
        </p>
      </div>
      <div className="space-y-10">
        {research.map((r, i) => (
          <Card key={r.no} item={r} i={i} total={research.length} />
        ))}
      </div>
    </section>
  );
}
