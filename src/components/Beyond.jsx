import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { LuBrain, LuGamepad2, LuGlobe } from "react-icons/lu";
import { images, interests } from "../data";

const icons = [LuBrain, LuGamepad2, LuGlobe];

function Photo({ src, alt, caption, progress, tall }) {
  const x = useTransform(progress, [0, 1], ["-12%", "12%"]);
  return (
    <figure className={`relative shrink-0 overflow-hidden rounded-[28px] border border-line ${tall ? "h-[68vh] w-[48vh]" : "h-[56vh] w-[74vh]"} max-w-[86vw]`}>
      <motion.img src={src} alt={alt} loading="lazy" style={{ x, scale: 1.3 }} className="h-full w-full object-cover" />
      <figcaption className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-ink/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] backdrop-blur">
        {caption}
      </figcaption>
    </figure>
  );
}

function Interest({ item, i }) {
  const Icon = icons[i];
  return (
    <div className="flex h-[56vh] w-[44vh] max-w-[80vw] shrink-0 flex-col justify-between rounded-[28px] border border-line bg-surface p-8">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-lime text-2xl text-ink">
        <Icon />
      </span>
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Interest 0{i + 1}</p>
        <h3 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight">{item.title}</h3>
        <p className="mt-3 text-muted">{item.text}</p>
      </div>
    </div>
  );
}

export default function Beyond() {
  const section = useRef(null);
  const track = useRef(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (track.current) setDistance(track.current.scrollWidth - window.innerWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 800);
    return () => { window.removeEventListener("resize", measure); clearTimeout(t); };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);

  return (
    <section ref={section} className="relative" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex items-center gap-6 pl-5 pr-[10vw] md:pl-[8vw]">
          <div className="w-[80vw] shrink-0 md:w-[42vw]">
            <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-muted">
              <span className="text-lime">(05)</span>
              <span className="h-px w-10 bg-line" /> Beyond the code
            </p>
            <h2 className="font-display text-5xl font-semibold leading-[1] tracking-tight md:text-7xl">
              A little more <span className="font-serif font-normal italic text-lime">about life</span> off the keyboard.
            </h2>
            <p className="mt-6 max-w-md text-muted">
              Suits for the presentations, late nights on rooftops with a laptop, and always something new to
              learn. Scroll →
            </p>
          </div>

          <Photo src={images.greenSuit} alt="Riyad in a green suit" caption="Presentation day" progress={smooth} tall />
          <Interest item={interests[0]} i={0} />
          <Photo src={images.nightWork} alt="Working late on a rooftop" caption="Late-night builds" progress={smooth} tall />
          <Interest item={interests[1]} i={1} />
          <Interest item={interests[2]} i={2} />
        </motion.div>

        <div className="absolute bottom-8 left-1/2 h-[2px] w-40 -translate-x-1/2 overflow-hidden rounded bg-line">
          <motion.div style={{ scaleX: smooth }} className="h-full origin-left bg-lime" />
        </div>
      </div>
    </section>
  );
}
