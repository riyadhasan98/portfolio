import { motion } from "framer-motion";
import { FaFacebookF } from "react-icons/fa6";
import { LuArrowUp, LuMail } from "react-icons/lu";
import { profile } from "../data";
import { ease, scrollToId } from "./ui";

export default function Footer() {
  const letters = profile.shortName.toUpperCase().split("");
  return (
    <footer className="relative overflow-hidden border-t border-line pt-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="max-w-sm text-muted">
          Designed & built by {profile.firstName} {profile.lastName} with React, Tailwind CSS & Framer Motion.
        </p>
        <div className="flex items-center gap-3">
          <a href={`mailto:${profile.email}`} aria-label="Email" className="grid h-11 w-11 place-items-center rounded-full border border-line transition hover:border-lime hover:text-lime">
            <LuMail />
          </a>
          <a href={profile.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-full border border-line transition hover:border-lime hover:text-lime">
            <FaFacebookF />
          </a>
          <button onClick={() => scrollToId("top")} className="flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-ink transition hover:bg-lime">
            Back to top <LuArrowUp />
          </button>
        </div>
      </div>

      <div className="mt-10 flex select-none justify-center overflow-hidden">
        {letters.map((l, i) => (
          <motion.span
            key={i}
            initial={{ y: "60%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.08, ease }}
            whileHover={{ y: "-8%", color: "#c8ff3d" }}
            className="font-display text-[26vw] font-extrabold leading-[0.8] tracking-[-0.06em] text-stroke"
          >
            {l}
          </motion.span>
        ))}
      </div>

      <div className="mx-auto flex max-w-7xl justify-between px-5 py-6 font-mono text-xs text-muted md:px-8">
        <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
        <span>Dhaka, Bangladesh</span>
      </div>
    </footer>
  );
}
