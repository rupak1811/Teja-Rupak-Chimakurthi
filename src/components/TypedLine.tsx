"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function TypedLine({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? text.length : 0);

  useEffect(() => {
    if (reduce) return;
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= text.length) window.clearInterval(id);
    }, 42);
    return () => window.clearInterval(id);
  }, [text, reduce]);

  const slice = text.slice(0, shown);

  return (
    <span className="inline-block max-w-full min-h-[1.4em] text-pretty">
      <span className="bg-gradient-to-r from-white via-cyan-100 to-white/80 bg-clip-text text-transparent">
        {slice}
      </span>
      <span className="ml-0.5 inline-block h-[1em] w-0.5 animate-pulse bg-[#00F5FF] align-middle shadow-[0_0_12px_#00F5FF]" />
    </span>
  );
}
