"use client";

import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    function updateProgress() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const nextProgress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
        setProgress(Math.min(100, Math.max(0, Math.round(nextProgress))));
      });
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div
      role="progressbar"
      aria-label="Progresi gulir halaman"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      className="scroll-progress fixed left-2 top-1/2 z-30 h-24 w-1 -translate-y-1/2 overflow-hidden rounded-full bg-black/15 sm:left-4 sm:h-28"
    >
      <span
        aria-hidden="true"
        className="block w-full rounded-full bg-ink"
        style={{ height: `${progress}%` }}
      />
    </div>
  );
}
