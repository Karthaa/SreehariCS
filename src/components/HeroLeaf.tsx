"use client";

import { useEffect, useState } from "react";
import SadyaLeaf from "./SadyaLeaf";

/** Plays the serving sequence once on load; static and complete with reduced motion. */
export default function HeroLeaf({ className }: { className?: string }) {
  const [stage, setStage] = useState(1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage(5);
      return;
    }
    const timers = [2, 3, 4, 5].map((s, i) => window.setTimeout(() => setStage(s), 450 + i * 650));
    return () => timers.forEach(clearTimeout);
  }, []);
  return <SadyaLeaf stage={stage} className={className} title="Illustration: a Kerala Sadya being served on a banana leaf" />;
}
