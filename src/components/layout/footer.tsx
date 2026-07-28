import { socials } from "@/data/socials";

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-display text-4xl leading-none text-ink sm:text-5xl">
              Let&apos;s build<br />
              something<br />
              <span className="bg-highlight px-2">worth shipping.</span>
            </div>
            <a
              href="mailto:djemili.contact@gmail.com"
              className="mt-8 inline-block text-sm font-medium underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
            >
              djemili.contact@gmail.com
            </a>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Navigate</div>
            <ul className="mt-4 space-y-2 text-sm text-ink/80">
              <li><a href="#work">Selected Work</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Elsewhere</div>
            <ul className="mt-4 space-y-2 text-sm text-ink/80">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="hover:text-brand" target="_blank" rel="noreferrer">
                    {s.label} — {s.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} — Djemili Taha Abdelwadoud. All rights reserved.</span>
          <span>Designed & built in-house · v1.0</span>
        </div>
      </div>
    </footer>
  );
}