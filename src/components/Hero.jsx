import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { LuArrowDown, LuArrowUpRight } from "react-icons/lu";
import { SiFiverr } from "react-icons/si";
import { images, profile } from "../data";
import { Magnetic, ease, scrollToId } from "./ui";

function Letters({ text, ready, delay = 0, className = "" }) {
  return (
    <span className={`inline-flex overflow-hidden pb-[0.08em] ${className}`} aria-label={text}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block"
          initial={{ y: "115%" }}
          animate={ready ? { y: "0%" } : {}}
          transition={{ duration: 1, delay: delay + i * 0.035, ease }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

function RotatingBadge() {
  const text = "AVAILABLE FOR FREELANCE • TOP RATED ON FIVERR • ";
  return (
    <div className="relative grid h-28 w-28 place-items-center rounded-full bg-lime text-ink shadow-[0_0_60px_-10px_rgba(200,255,61,0.7)] md:h-32 md:w-32">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id="circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text className="fill-ink font-mono text-[8.2px] font-medium tracking-[0.12em]">
          <textPath href="#circle">{text}</textPath>
        </text>
      </svg>
      <LuArrowUpRight className="text-3xl" />
    </div>
  );
}

export default function Hero({ ready }) {
  const [role, setRole] = useState(0);
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 800], [0, 140]);
  const textY = useTransform(scrollY, [0, 800], [0, -80]);
  const fade = useTransform(scrollY, [0, 600], [1, 0]);

  // 3D tilt for the portrait
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 18 });

  useEffect(() => {
    const t = setInterval(() => setRole((r) => (r + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
      {/* background */}
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] animate-aurora rounded-full bg-lime/20 blur-[140px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[460px] w-[460px] animate-aurora rounded-full bg-mint/15 blur-[140px] [animation-delay:-6s]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-12">
        {/* Text */}
        <motion.div style={{ y: textY, opacity: fade }} className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mb-8 inline-flex items-center rounded-full border border-line bg-surface/60 p-1.5 text-sm text-muted backdrop-blur"
          >
            <span className="flex items-center gap-1.5 rounded-full bg-lime/10 px-3 py-1 font-mono text-xs text-lime">
              <SiFiverr className="text-base" /> Top Rated
            </span>
          </motion.div>

          <h1 className="font-display font-bold leading-[0.9] tracking-[-0.04em]">
            <span className="block text-[clamp(2.9rem,7vw,6rem)]">
              <Letters text={profile.firstName} ready={ready} delay={0.2} />
            </span>
            <span className="flex items-end gap-4 text-[clamp(2.9rem,7vw,6rem)]">
              <Letters text={profile.lastName} ready={ready} delay={0.55} className="font-serif font-normal italic tracking-[-0.02em] text-lime" />
              <motion.span
                initial={{ scaleX: 0 }}
                animate={ready ? { scaleX: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.9, ease }}
                className="mb-[0.25em] hidden h-[3px] flex-1 origin-left bg-gradient-to-r from-lime/70 to-transparent sm:block"
              />
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-8 flex h-9 items-center gap-3 overflow-hidden font-display text-xl text-fg md:text-2xl"
          >
            <span className="text-muted">I'm a</span>
            <span className="relative inline-flex h-9 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={role}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="whitespace-nowrap font-medium text-fg"
                >
                  {profile.roles[role]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.1, duration: 0.8, ease }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          >
            I build modern, scalable web apps, craft clean interfaces, and research how machine learning can
            hold up in the real world — leading a small team that ships for clients around the globe.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.25, duration: 0.8, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <button
                onClick={() => scrollToId("work")}
                className="group flex items-center gap-3 rounded-full bg-lime py-4 pl-7 pr-4 font-medium text-ink transition hover:shadow-[0_0_40px_-5px_rgba(200,255,61,0.7)]"
              >
                View my work
                <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-lime transition-transform duration-500 group-hover:rotate-45">
                  <LuArrowUpRight />
                </span>
              </button>
            </Magnetic>
            <Magnetic>
              <button
                onClick={() => scrollToId("contact")}
                className="rounded-full border border-line px-7 py-4 font-medium transition hover:border-fg/40 hover:bg-white/5"
              >
                Let's talk
              </button>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Portrait */}
        <motion.div style={{ y: imgY }} className="relative mx-auto w-full max-w-md lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.85, clipPath: "inset(100% 0% 0% 0% round 32px)" }}
            animate={ready ? { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 32px)" } : {}}
            transition={{ duration: 1.4, delay: 0.35, ease }}
            style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1000 }}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set((e.clientX - r.left) / r.width - 0.5);
              my.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onMouseLeave={() => { mx.set(0); my.set(0); }}
            data-cursor="Hello!"
            className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-line bg-surface"
          >
            <motion.img
              src={images.hero}
              alt="Mehedi Hasan Riyad"
              initial={{ scale: 1.4 }}
              animate={ready ? { scale: 1.02 } : {}}
              transition={{ duration: 1.8, delay: 0.35, ease }}
              className="h-full w-full object-cover object-top"
              fetchpriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Currently</p>
                <p className="font-display text-lg font-semibold">Building & researching</p>
              </div>
            </div>
          </motion.div>

          {/* floating chips */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 1.4, duration: 0.8, ease }}
            className="absolute -left-4 top-14 lg:-left-8"
          >
            <div className="animate-float rounded-2xl border border-line bg-ink/80 px-4 py-3 shadow-2xl backdrop-blur-xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Fiverr</p>
              <p className="flex items-center gap-2 font-display font-semibold">
                <span className="text-lime">★★★★★</span> Top Rated
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
            animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
            transition={{ delay: 1.55, duration: 1, ease }}
            className="absolute -bottom-10 -right-3 md:-right-10"
          >
            <button onClick={() => scrollToId("contact")} aria-label="Contact">
              <RotatingBadge />
            </button>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollToId("about")}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted md:flex"
      >
        Scroll
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <LuArrowDown />
        </motion.span>
      </motion.button>
    </section>
  );
}
