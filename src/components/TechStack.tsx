"use client";

import { motion, useReducedMotion } from "framer-motion";
import { techStackFloat } from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";
import { SkillIcon } from "@/components/SkillIcon";

export function TechStack() {
  const reduce = useReducedMotion();

  return (
    <section
      id="stack"
      className="relative scroll-mt-[max(7rem,calc(5.5rem+env(safe-area-inset-top,0px)))] px-page py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#00F5FF]">
            Tech stack
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Tools I ship with
          </h2>
        </Reveal>

        <Reveal delay={0.06} className="mt-12">
          <div className="min-w-0 rounded-[1.5rem] border border-white/7 bg-white/3 p-4 backdrop-blur-xl sm:rounded-[2rem] sm:p-10">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
              {techStackFloat.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 120,
                    damping: 18,
                    delay: i * 0.03,
                  }}
                  className="flex aspect-square min-h-[4.75rem] flex-col items-center justify-center gap-2 rounded-xl border border-white/8 bg-linear-to-b from-white/7 to-transparent px-2 py-3 text-center shadow-inner sm:min-h-0 sm:rounded-2xl sm:py-4"
                >
                  <motion.div
                    className="flex flex-col items-center gap-1.5"
                    animate={
                      reduce
                        ? undefined
                        : {
                            y: [0, -6, 0],
                          }
                    }
                    transition={{
                      duration: 3.2 + (i % 5) * 0.15,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.08,
                    }}
                  >
                    <SkillIcon label={t.name} size={40} className="rounded-xl" />
                    <span className="max-w-full hyphens-auto break-words text-center text-[10px] font-semibold uppercase leading-tight tracking-wide text-white/80 sm:text-[11px]">
                      {t.name}
                    </span>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
