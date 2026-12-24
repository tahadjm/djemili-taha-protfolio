import hostGrotesk from "@fontsource-variable/host-grotesk/files/host-grotesk-latin-wght-normal.woff2?url";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";
import { MotionConfig } from "motion/react";
import { useEffect, type CSSProperties, type ReactNode } from "react";
import { SiteLayout } from "@/components/layout/site-layout";
import { PageMotion } from "@/components/motion/page-motion";
import { PillLink } from "@/components/shared/round-link";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { NAME } from "../lib/seo";
import appCss from "../styles.css?url";

/** Runs before first paint: greet once per visit, on the homepage only. */
const introScript = `try{if(location.pathname==="/"&&!sessionStorage.greeted&&matchMedia("(prefers-reduced-motion: no-preference)").matches){sessionStorage.greeted="1";document.documentElement.classList.add("play-intro")}}catch(e){}`;

function NotFoundComponent() {
  return (
    <SiteLayout>
      <div className="wrap flex min-h-[80svh] flex-col justify-center pb-20 pt-40">
        <title>Page not found | Taha Djemili</title>
        <meta name="robots" content="noindex" />
        <h1 className="title-xl">This page doesn’t exist</h1>
        <p className="lead mt-6">It may have moved. The projects are a good place to look.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <PillLink to="/work">See my work</PillLink>
          <PillLink to="/">Go home</PillLink>
        </div>
      </div>
    </SiteLayout>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <SiteLayout>
      <div className="wrap flex min-h-[80svh] flex-col justify-center pb-20 pt-40">
        <h1 className="title-xl">This page didn’t load</h1>
        <p className="lead mt-6">Try again, or go back to the homepage.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="fill min-h-14 rounded-full border border-input px-7"
          >
            Try again
          </button>
          <PillLink to="/">Go home</PillLink>
        </div>
      </div>
    </SiteLayout>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: NAME },
      { name: "theme-color", content: "#999d9c" },
    ],
    links: [
      {
        rel: "preload",
        href: hostGrotesk,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    // The greeting script adds a class before React starts.
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <div className="intro" aria-hidden="true">
          {["Hello", "Bonjour", "مرحبا"].map((word, index) => (
            <span key={word} style={{ "--i": index } as CSSProperties}>
              {word}
            </span>
          ))}
        </div>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
        <Analytics />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <PageMotion>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </PageMotion>
    </QueryClientProvider>
  );
}
