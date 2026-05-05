"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useEffect } from "react";

export function MouseSpotlight() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ??
      false;
    if (prefersReduced) return;

    const coarse =
      window.matchMedia?.("(pointer: coarse)").matches ?? false;
    if (coarse) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  const background = useMotionTemplate`
    radial-gradient(520px circle at ${x}px ${y}px, rgba(0, 245, 255, 0.12), transparent 55%),
    radial-gradient(380px circle at ${x}px ${y}px, rgba(108, 99, 255, 0.14), transparent 50%)
  `;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] hidden mix-blend-screen lg:block"
      style={{ background }}
    />
  );
}
