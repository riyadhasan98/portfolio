import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LuGraduationCap, LuMapPin } from "react-icons/lu";
import { education, images, profile, stats } from "../data";
import { Counter, Reveal, RevealImage, SectionLabel, SplitWords } from "./ui";

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-6, 6]);

  return (
    <section id="about" ref={ref} className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-40">
      <div className="grid items-start gap-16 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <motion.div style={{ y }}>
            <RevealImage
              src={images.aboutSuit}
              alt="Mehedi Hasan Riyad in a black suit"
              className="aspect-[3/4] rounded-[28px]"
            />
          </motion.div>
          <motion.div
            style={{ rotate }}
            className="absolute -bottom-6 -right-2 rounded-2xl border border-line bg-surface/90 p-4 backdrop-blur-xl md:-right-8"
          >
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              <LuMapPin className="text-lime" /> Based in
            </p>
            <p className="font-display text-lg font-semibold">Mirpur, Dhaka</p>
            <p className="text-xs text-muted">Hometown · {profile.hometown}</p>
          </motion.div>
        </div>

        <div className="lg:col-span-7 lg:pt-10">
          <SectionLabel no="01">About me</SectionLabel>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            <SplitWords text="Designing clean interfaces, engineering intelligent systems." italic={[2]} />
          </h2>

          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">{profile.about}</p>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.1 * i} className="bg-ink p-6">
                <p className="font-display text-4xl font-bold tracking-tight">
                  {typeof s.value === "number" ? <Counter to={s.value} /> : s.value}
                  <span className="text-lime">{s.suffix && (typeof s.value === "number" ? s.suffix : ` ${s.suffix}`)}</span>
                </p>
                <p className="mt-2 text-sm text-muted">{s.label}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-6 flex items-center gap-5 rounded-3xl border border-line bg-surface p-6">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-lime/10 text-2xl text-lime">
                <LuGraduationCap />
              </span>
              <div className="flex-1">
                <p className="font-display text-lg font-semibold">{education.degree}</p>
                <p className="text-sm text-muted">
                  {education.major} · {education.institution}
                </p>
              </div>
              <span className="hidden rounded-full border border-line px-4 py-1.5 font-mono text-sm sm:block">
                {education.year}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
