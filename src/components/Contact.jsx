import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaFacebookF, FaWhatsapp } from "react-icons/fa6";
import { LuArrowUpRight, LuCheck, LuCopy, LuMail, LuMapPin, LuPhone, LuSend } from "react-icons/lu";
import { images, profile } from "../data";
import { GlowCard, Magnetic, Reveal, SectionLabel, SplitWords } from "./ui";

function ContactRow({ icon: Icon, label, value, href, onCopy, copied, external }) {
  return (
    <GlowCard className="group rounded-2xl border border-line bg-surface transition-colors hover:bg-surface-2">
      <div className="flex items-center gap-4 p-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ink text-lg text-lime transition-transform duration-500 group-hover:scale-110">
          <Icon />
        </span>
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="min-w-0 flex-1"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{label}</p>
          <p className="truncate font-medium">{value}</p>
        </a>
        {onCopy ? (
          <button
            onClick={onCopy}
            aria-label={`Copy ${label}`}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition hover:border-lime hover:text-lime"
          >
            {copied ? <LuCheck className="text-lime" /> : <LuCopy />}
          </button>
        ) : (
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={label}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition group-hover:rotate-45 group-hover:border-lime group-hover:text-lime"
          >
            <LuArrowUpRight />
          </a>
        )}
      </div>
    </GlowCard>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const copy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(""), 1800);
    } catch { /* clipboard blocked — ignore */ }
  };

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const input =
    "w-full border-b border-line bg-transparent py-4 text-lg outline-none transition-colors placeholder:text-muted/60 focus:border-lime";

  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-36">
      <div className="pointer-events-none absolute left-1/2 top-40 h-[600px] w-[900px] -translate-x-1/2 animate-aurora rounded-full bg-lime/10 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionLabel no="06">Contact</SectionLabel>
        <h2 className="font-display text-[clamp(2.8rem,8vw,7rem)] font-bold leading-[0.95] tracking-[-0.04em]">
          <SplitWords text="Let's build something remarkable." italic={[3]} stagger={0.08} />
        </h2>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          {/* form */}
          <Reveal className="lg:col-span-7">
            <form onSubmit={submit} className="rounded-[32px] border border-line bg-surface/60 p-7 backdrop-blur md:p-10">
              <div className="grid gap-2 md:grid-cols-2 md:gap-8">
                <input required placeholder="Your name" className={input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input required type="email" placeholder="Your email" className={input} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <textarea
                required
                rows={5}
                placeholder="Tell me about your project…"
                className={`${input} mt-2 resize-none`}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-muted">Opens your email app with the message ready to send.</p>
                <Magnetic>
                  <button
                    type="submit"
                    className="group flex items-center gap-3 rounded-full bg-lime py-4 pl-7 pr-4 font-medium text-ink transition hover:shadow-[0_0_40px_-5px_rgba(200,255,61,0.7)]"
                  >
                    <AnimatePresence mode="wait">
                      <motion.span key={sent ? "s" : "n"} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}>
                        {sent ? "Opening mail…" : "Send message"}
                      </motion.span>
                    </AnimatePresence>
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-lime transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">
                      <LuSend />
                    </span>
                  </button>
                </Magnetic>
              </div>
            </form>
          </Reveal>

          {/* channels */}
          <div className="space-y-3 lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="mb-5 flex items-center gap-4 rounded-2xl border border-line bg-surface p-3">
                <img src={images.smile} alt="Riyad" loading="lazy" className="h-16 w-16 rounded-xl object-cover object-top" />
                <div>
                  <p className="font-display text-lg font-semibold">{profile.firstName} {profile.lastName}</p>
                  <p className="flex items-center gap-2 text-sm text-muted">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" /> Open to new projects
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <ContactRow icon={LuMail} label="Email" value={profile.email} href={`mailto:${profile.email}`} onCopy={() => copy("email", profile.email)} copied={copied === "email"} />
            </Reveal>
            <Reveal delay={0.2}>
              <ContactRow icon={LuPhone} label="Phone" value={profile.phone} href={`tel:${profile.phoneIntl}`} onCopy={() => copy("phone", profile.phone)} copied={copied === "phone"} />
            </Reveal>
            <Reveal delay={0.25}>
              <ContactRow icon={FaWhatsapp} label="WhatsApp" value="Chat on WhatsApp" href={`https://wa.me/${profile.phoneIntl.replace("+", "")}`} external />
            </Reveal>
            <Reveal delay={0.3}>
              <ContactRow icon={FaFacebookF} label="Facebook" value="Mehedi Hasan Riyad" href={profile.facebook} external />
            </Reveal>
            <Reveal delay={0.35}>
              <ContactRow icon={LuMapPin} label="Location" value={profile.location} href="https://maps.google.com/?q=Mirpur,Dhaka" external />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
