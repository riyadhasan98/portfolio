import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LuArrowUpRight, LuCheck, LuUsers } from "react-icons/lu";
import { SiFiverr } from "react-icons/si";
import { experience, images, projects } from "../data";
import { GlowCard, Reveal, SectionLabel, SplitWords, ease, scrollToId } from "./ui";

function CinemaBuzzMock() {
  return (
    <div className="relative h-full min-h-[320px] overflow-hidden rounded-[22px] bg-[radial-gradient(ellipse_at_top_left,#3b0d14,transparent_60%),radial-gradient(ellipse_at_bottom_right,#2b1f05,transparent_60%),#0d0b0c]">
      {/* film perforations */}
      {["top-3", "bottom-3"].map((p) => (
        <div key={p} className={`absolute ${p} left-0 flex w-[200%] gap-3 animate-marquee`}>
          {Array.from({ length: 60 }).map((_, i) => (
            <span key={i} className="h-3 w-5 shrink-0 rounded-[3px] bg-white/10" />
          ))}
        </div>
      ))}

      <div className="absolute inset-0 flex items-center justify-center gap-6 px-6">
        {/* logo tile */}
        <motion.div
          initial={{ rotate: -12, y: 40, opacity: 0 }}
          whileInView={{ rotate: -6, y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="grid h-36 w-36 place-items-center rounded-[28px] bg-gradient-to-br from-[#ff3d5a] to-[#ffb020] shadow-[0_30px_80px_-20px_rgba(255,61,90,0.6)] md:h-44 md:w-44"
        >
          <div className="text-center leading-none text-white">
            <span className="block font-display text-5xl font-extrabold tracking-tighter md:text-6xl">CB</span>
            <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.35em]">CinemaBuzz</span>
          </div>
        </motion.div>

        {/* phone profile mock */}
        <motion.div
          initial={{ rotate: 14, y: 60, opacity: 0 }}
          whileInView={{ rotate: 5, y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.15, ease }}
          className="hidden w-40 rounded-[26px] border border-white/10 bg-[#141214] p-2.5 shadow-2xl sm:block md:w-44"
        >
          <div className="h-16 rounded-2xl bg-gradient-to-r from-[#ff3d5a]/70 to-[#ffb020]/70" />
          <div className="-mt-6 ml-3 h-12 w-12 rounded-full border-4 border-[#141214] bg-gradient-to-br from-[#ffb020] to-[#ff3d5a]" />
          <div className="mt-2 space-y-1.5 px-1">
            <div className="h-2 w-20 rounded bg-white/70" />
            <div className="h-1.5 w-14 rounded bg-white/25" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-md bg-white/[0.07]" />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function Work() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [80, 28]);
  const job = experience[0];
  const p = projects[0];

  return (
    <section id="work" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionLabel no="03">Experience & work</SectionLabel>
        <h2 className="max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
          <SplitWords text="Shipping for clients around the globe." italic={[3, 4]} />
        </h2>
      </div>

      {/* Workspace image with scroll-scale */}
      <div ref={ref} className="mx-auto mt-14 max-w-7xl px-5 md:px-8">
        <motion.div style={{ scale, borderRadius: radius }} className="relative overflow-hidden border border-line">
          <img src={images.workspace} alt="Riyad's dual-monitor workspace" loading="lazy" className="h-[300px] w-full object-cover sm:h-[440px] md:h-[620px]" />
          <div className="absolute inset-0 hidden bg-gradient-to-t from-ink via-ink/40 to-transparent md:block" />

          <div className="relative grid gap-6 bg-surface p-6 md:absolute md:inset-x-0 md:bottom-0 md:grid-cols-2 md:bg-transparent md:p-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3 py-1 font-mono text-xs font-medium text-ink">
                <SiFiverr className="text-base" /> {job.org}
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight md:text-4xl">
                {job.role}
              </h3>
            </div>
            <ul className="space-y-3 self-end">
              {job.points.map((pt, i) => (
                <motion.li
                  key={pt}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.12, duration: 0.7, ease }}
                  className="flex gap-3 text-sm text-fg/85 md:text-base"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime/15 text-xs text-lime">
                    {i === 2 ? <LuUsers /> : <LuCheck />}
                  </span>
                  {pt}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Projects */}
      <div className="mx-auto mt-24 max-w-7xl px-5 md:px-8">
        <Reveal className="mb-8 flex items-end justify-between">
          <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Featured <span className="font-serif font-normal italic text-lime">project</span>
          </h3>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Selected work</span>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <GlowCard data-cursor="View" className="group h-full rounded-[28px] border border-line bg-surface p-3">
              <div className="transition-transform duration-700 group-hover:scale-[0.985]">
                <CinemaBuzzMock />
              </div>
              <div className="flex flex-col gap-4 p-5 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                    {p.date} · {p.role}
                  </p>
                  <h4 className="mt-2 font-display text-3xl font-semibold tracking-tight">{p.name}</h4>
                  <p className="mt-2 max-w-lg text-muted">{p.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 md:max-w-[220px] md:justify-end">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </GlowCard>
          </Reveal>

          <Reveal delay={0.15}>
            <button
              onClick={() => scrollToId("contact")}
              data-cursor="Let's go"
              className="group relative flex h-full min-h-[320px] w-full flex-col justify-between overflow-hidden rounded-[28px] border border-dashed border-lime/30 bg-lime/[0.03] p-8 text-left transition-colors hover:bg-lime/[0.07]"
            >
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-lime">Next up</span>
              <div>
                <h4 className="font-display text-4xl font-semibold leading-tight tracking-tight">
                  Your project <span className="font-serif font-normal italic">could be here.</span>
                </h4>
                <p className="mt-3 text-muted">Web app, landing page, dashboard or a full brand — let's build it.</p>
              </div>
              <span className="grid h-14 w-14 place-items-center rounded-full bg-lime text-2xl text-ink transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
                <LuArrowUpRight />
              </span>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
