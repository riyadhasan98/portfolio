import { motion } from "framer-motion";
import { LuBrain, LuLayers, LuPalette, LuServer, LuTerminal } from "react-icons/lu";
import {
  SiDjango, SiExpress, SiFastapi, SiFigma, SiFramer, SiJavascript, SiNextdotjs, SiNodedotjs,
  SiPython, SiReact, SiTailwindcss, SiWebflow, SiWordpress,
} from "react-icons/si";
import { skills } from "../data";
import { GlowCard, SectionLabel, SplitWords, ease } from "./ui";

const toolIcon = {
  Figma: SiFigma, Framer: SiFramer, Webflow: SiWebflow, WordPress: SiWordpress,
  JavaScript: SiJavascript, React: SiReact, "Next.js": SiNextdotjs, "Tailwind CSS": SiTailwindcss,
  "Node.js": SiNodedotjs, Express: SiExpress, Python: SiPython, Django: SiDjango, FastAPI: SiFastapi,
};
const catIcon = { design: LuPalette, frontend: LuLayers, backend: LuServer, data: LuBrain, tools: LuTerminal };
const span = {
  design: "lg:col-span-3",
  frontend: "lg:col-span-3",
  backend: "lg:col-span-2",
  data: "lg:col-span-2",
  tools: "lg:col-span-2",
};

function DataViz() {
  // little animated feature-importance bars
  const bars = [0.92, 0.74, 0.61, 0.48, 0.33];
  return (
    <div className="mt-6 space-y-2">
      {bars.map((b, i) => (
        <div key={i} className="flex items-center gap-3">
          <span className="w-10 font-mono text-[10px] text-muted">f{String(i + 1).padStart(2, "0")}</span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/5">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-mint to-lime"
              initial={{ width: 0 }}
              whileInView={{ width: `${b * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.3 + i * 0.12, ease }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function CodeLines() {
  const lines = ["$ python -m venv .venv", "$ .venv\\Scripts\\activate", "$ code ."];
  return (
    <div className="mt-6 rounded-xl border border-line bg-ink p-4 font-mono text-xs text-muted">
      {lines.map((l, i) => (
        <motion.p
          key={l}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 + i * 0.35 }}
        >
          <span className="text-lime">{l.slice(0, 1)}</span>
          {l.slice(1)}
        </motion.p>
      ))}
      <span className="inline-block h-3.5 w-2 animate-pulse bg-lime align-middle" />
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel no="02">Skills & stack</SectionLabel>
          <h2 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            <SplitWords text="From Figma frames to trained models." italic={[3]} />
          </h2>
        </div>
        <p className="max-w-sm text-muted">
          One person across the whole pipeline — design, frontend, backend and the data science underneath.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-6">
        {skills.map((s, i) => {
          const Icon = catIcon[s.key];
          return (
            <motion.div
              key={s.key}
              className={span[s.key]}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease }}
            >
              <GlowCard className="group h-full overflow-hidden rounded-[28px] border border-line bg-surface p-7 transition-colors duration-500 hover:bg-surface-2">
                <div className="pointer-events-none absolute -right-4 -top-6 font-display text-[9rem] font-bold leading-none text-white/[0.03] transition-transform duration-700 group-hover:-translate-y-2">
                  0{i + 1}
                </div>
                <div className="relative flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-ink text-xl text-lime transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                    <Icon />
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{s.title}</h3>
                </div>
                <p className="relative mt-4 max-w-md text-muted">{s.blurb}</p>

                <div className="relative mt-6 flex flex-wrap gap-2">
                  {s.items.map((it) => {
                    const TI = toolIcon[it];
                    return (
                      <span
                        key={it}
                        className="flex items-center gap-2 rounded-full border border-line bg-ink/60 px-3.5 py-1.5 text-sm transition-colors hover:border-lime/50 hover:text-lime"
                      >
                        {TI && <TI className="text-base" />}
                        {it}
                      </span>
                    );
                  })}
                </div>

                {s.key === "data" && <DataViz />}
                {s.key === "tools" && <CodeLines />}
              </GlowCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
