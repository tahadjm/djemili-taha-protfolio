import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";

const StackOrbit = lazy(() => import("./stack-orbit"));

function StaticOrbit() {
  return (
    <div className="absolute inset-12 rotate-[-25deg] rounded-[45%] border border-highlight/50 shadow-[inset_0_0_40px_rgba(169,198,179,0.12)]">
      <div className="absolute inset-6 rotate-45 rounded-[40%] border border-highlight/40" />
    </div>
  );
}

class ArtBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <StaticOrbit /> : this.props.children;
  }
}

export function StackArt() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.1 });
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => setEnabled(media.matches);
    const visibility = () => setPageVisible(!document.hidden);
    update();
    visibility();
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  const showScene = enabled && !reduceMotion && visible;
  return (
    <div ref={ref} className="relative hidden h-64 w-72 shrink-0 lg:block">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {showScene ? (
          <ArtBoundary>
            <Suspense fallback={<StaticOrbit />}>
              <StackOrbit running={!paused && pageVisible} />
            </Suspense>
          </ArtBoundary>
        ) : (
          <StaticOrbit />
        )}
      </div>
      {showScene && (
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play 3D animation" : "Pause 3D animation"}
          className="absolute bottom-0 right-0 grid h-11 w-11 place-items-center rounded-full border border-input bg-card text-muted-foreground hover:text-highlight"
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      )}
    </div>
  );
}
