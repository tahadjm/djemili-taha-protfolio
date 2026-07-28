import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { socials, location } from "@/data/socials";

const projectTypes = ["Web App", "Mobile App", "Backend / API", "End-to-end Product", "Something Else"];

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-brand py-32 text-white sm:py-40">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.12] noise-overlay mix-blend-overlay" />

      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-white/70">
              <span className="h-px w-8 bg-current opacity-50" />
              Contact / 06
            </div>
            <h2 className="mt-6 font-display leading-[0.9] text-white text-6xl sm:text-7xl md:text-8xl">
              Have a<br />project<br />
              <span className="bg-highlight px-2 text-ink">in mind?</span>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-white/80">
              Tell me what you&apos;re building. I&apos;ll reply within one business day with next steps,
              a rough timeline, and honest thoughts.
            </p>

            <div className="mt-12 space-y-6 border-t border-white/15 pt-8">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-6 border-b border-white/10 pb-4 text-lg"
                >
                  <span className="font-display text-2xl">{s.label}</span>
                  <span className="flex items-center gap-2 text-white/70 group-hover:text-highlight">
                    {s.handle}
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              ))}
              <div className="text-xs uppercase tracking-[0.2em] text-white/60">{location}</div>
            </div>
          </div>

          <form
            className="lg:col-span-6"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Name" name="name" />
              <Field label="Email" name="email" type="email" />
              <Field label="Company" name="company" />
              <div>
                <label className="text-[11px] uppercase tracking-[0.2em] text-white/70">Project Type</label>
                <select
                  name="type"
                  className="mt-2 w-full appearance-none border-b border-white/30 bg-transparent py-3 text-base text-white outline-none focus:border-highlight"
                  defaultValue=""
                >
                  <option value="" disabled className="text-ink">Select…</option>
                  {projectTypes.map((t) => (
                    <option key={t} value={t} className="text-ink">{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-8">
              <label className="text-[11px] uppercase tracking-[0.2em] text-white/70">Message</label>
              <textarea
                name="message"
                rows={5}
                className="mt-2 w-full resize-none border-b border-white/30 bg-transparent py-3 text-base text-white outline-none focus:border-highlight"
                placeholder="Tell me about your project…"
              />
            </div>

            <button
              type="submit"
              className="mt-10 inline-flex items-center gap-2 bg-highlight px-8 py-4 text-sm font-semibold text-ink transition hover:brightness-95"
            >
              {sent ? "Message sent — talk soon" : "Send message"}
              <ArrowUpRight size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label className="text-[11px] uppercase tracking-[0.2em] text-white/70">{label}</label>
      <input
        name={name}
        type={type}
        className="mt-2 w-full border-b border-white/30 bg-transparent py-3 text-base text-white outline-none focus:border-highlight"
      />
    </div>
  );
}