import { marqueeWords } from "../data";

function Row({ reverse = false, outline = false }) {
  const list = [...marqueeWords, ...marqueeWords];
  return (
    <div className="flex overflow-hidden">
      <div className={`flex shrink-0 items-center gap-10 pr-10 ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}>
        {list.map((w, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span
              className={`font-display text-4xl font-bold tracking-tight md:text-6xl ${
                outline ? "text-stroke" : "text-fg"
              }`}
            >
              {w}
            </span>
            <span className="text-2xl text-lime md:text-3xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="relative space-y-3 border-y border-line py-8 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
      <Row />
      <Row reverse outline />
    </div>
  );
}
