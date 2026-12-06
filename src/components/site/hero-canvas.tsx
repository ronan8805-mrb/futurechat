import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";

const SignalCore = lazy(() => import("./signal-core"));

function Mark() {
  return (
    <div className="absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-24" aria-hidden>
      <div className="relative size-64 sm:size-80">
        <div className="absolute inset-10 rounded-full border border-line" />
        <div className="absolute inset-0 rounded-full border border-signal/70" />
        <div className="absolute inset-16 rounded-full border border-fg/30" />
        <div className="absolute top-1/2 left-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal" />
      </div>
    </div>
  );
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <Mark />;
    return this.props.children;
  }
}

export function HeroCanvas() {
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReady(true);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden>
      {ready ? (
        <SceneBoundary>
          <Suspense fallback={<Mark />}>
            <SignalCore reduced={reduced} />
          </Suspense>
        </SceneBoundary>
      ) : (
        <Mark />
      )}
    </div>
  );
}
