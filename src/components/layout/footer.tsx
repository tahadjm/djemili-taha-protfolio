import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { socials } from "@/data/socials";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <MaxWidthWrapper className="py-12 sm:py-16">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
          <div>
            <Link to="/" className="font-display text-2xl text-foreground">
              Taha Djemili<span className="text-highlight">.</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
              Thoughtful engineering for the web,
              <br />
              mobile, and everything in between.
            </p>
          </div>
          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground"
          >
            <Link to="/work" className="inline-flex min-h-11 items-center hover:text-highlight">
              Work
            </Link>
            <a href="/#about" className="inline-flex min-h-11 items-center hover:text-highlight">
              About
            </a>
            <a
              href="/resume.pdf"
              className="inline-flex min-h-11 items-center hover:text-highlight"
            >
              Résumé
            </a>
          </nav>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-highlight"
              >
                {social.label} <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-border pt-6 text-xs leading-6 text-muted-foreground">
          <span>© {new Date().getFullYear()} Taha Djemili</span>
          <span>Annaba, Algeria · Available worldwide</span>
        </div>
      </MaxWidthWrapper>
    </footer>
  );
}
