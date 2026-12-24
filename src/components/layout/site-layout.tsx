import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Header } from "./header";

export function SiteLayout({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[95] rounded-full bg-ink px-6 py-3 text-paper focus:not-sr-only focus:fixed focus:left-5 focus:top-5"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="relative bg-paper outline-none">
        {children}
      </main>
      {footer ?? <Footer />}
    </>
  );
}
