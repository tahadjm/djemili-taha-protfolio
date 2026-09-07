import { ArrowDown, ArrowUpRight } from "lucide-react";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { AvatarImage } from "@/components/shared/avatar-image";
import { Reveal } from "@/components/shared/motion-primitives";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border bg-background">
      <MaxWidthWrapper className="pb-12 pt-32 sm:pb-16 sm:pt-40 lg:pt-44">
        <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-highlight" />
                Available for remote projects
              </p>
              <p className="mt-8 text-base font-medium text-foreground">
                Taha Djemili · Software Engineer
              </p>
            </Reveal>
            <Reveal delay={0.07}>
              <h1 className="page-title mt-5">
                Thoughtful code.
                <br />
                <span className="text-highlight">Useful products.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-7 max-w-lg text-base leading-8 text-muted-foreground sm:text-lg">
                I build web apps, mobile experiences, and the systems behind them. From your first
                idea to a product people can rely on.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#work" className="button-primary">
                  Explore my work <ArrowUpRight size={17} />
                </a>
                <a href="/resume.pdf" className="button-secondary">
                  View résumé <ArrowDown size={16} />
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.18} className="mx-auto w-full max-w-sm lg:justify-self-end">
            <div className="relative">
              <AvatarImage
                src="/images/profile.webp"
                alt="Taha Djemili holding his BITHACK award"
                size="hero"
                shape="rounded"
                frame="plain"
                animated={false}
                loading="eager"
                fetchPriority="high"
                wrapperClassName="!w-full aspect-[4/4.5]"
                imageClassName="object-[50%_center] saturate-[0.75]"
              />
              <div className="absolute -bottom-5 left-5 right-5 rounded-xl border border-border bg-card px-5 py-4 shadow-lg">
                <p className="eyebrow">A little recognition</p>
                <p className="mt-2 text-sm font-medium text-foreground">
                  BITHACK 2026 <span className="text-highlight">· 3rd place</span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-6 text-sm text-muted-foreground lg:mt-24">
          <span>Based in Annaba, Algeria · Working worldwide</span>
          <a
            href="#work"
            className="inline-flex min-h-11 items-center gap-3 transition-colors hover:text-highlight"
          >
            Selected work below <ArrowDown size={16} />
          </a>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
