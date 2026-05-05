"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, Sparkles, Trophy } from "lucide-react";
import { achievements } from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";
import { useFinePointer } from "@/hooks/useFinePointer";

const icons = {
  trophy: Trophy,
  sparkles: Sparkles,
  badge: Award,
} as const;

export function Achievements() {
  const reduce = useReducedMotion();
  const finePointer = useFinePointer();

  return (
    <section
      id="achievements"
      className="relative scroll-mt-[max(7rem,calc(5.5rem+env(safe-area-inset-top,0px)))] px-page py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#6C63FF]">
            Achievements
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Proof of momentum
          </h2>
        </Reveal>

        <div className="mt-10 grid min-w-0 grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 md:grid-cols-3">
          {achievements.map((a, i) => {
            const Icon = icons[a.icon];
            return (
              <motion.div
                key={a.title}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{
                  type: "spring",
                  stiffness: 90,
                  damping: 20,
                  delay: i * 0.08,
                }}
                whileHover={
                  reduce || !finePointer
                    ? undefined
                    : { y: -4, scale: 1.02 }
                }
                className="min-w-0 rounded-3xl border border-white/[0.08] bg-white/[0.045] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl transition active:border-[#00F5FF]/30 sm:p-7 hover:border-[#00F5FF]/30 hover:shadow-[0_0_40px_rgba(0,245,255,0.12)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00F5FF]/20 to-[#6C63FF]/25 text-[#00F5FF]">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {a.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
