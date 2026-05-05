"use client";

import { motion, useReducedMotion } from "framer-motion";
import { experiences } from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  const reduce = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative scroll-mt-[max(7rem,calc(5.5rem+env(safe-area-inset-top,0px)))] px-page py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#00F5FF]">
            Experience
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Impact across teams
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-white/55">
            Building production systems, leading squads, and shipping cloud-native
            products end to end.
          </p>
        </Reveal>

        <div className="relative mt-10 min-w-0 pl-6 sm:mt-14 sm:pl-12">
          <div className="absolute left-[7px] top-2 bottom-4 w-px bg-gradient-to-b from-[#00F5FF]/50 via-white/15 to-transparent sm:left-[15px]" />

          <ul className="space-y-12">
            {experiences.map((job, i) => (
              <motion.li
                key={job.id}
                className="relative"
                initial={reduce ? false : { opacity: 0, x: 24 }}
                whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-12%" }}
                transition={{
                  type: "spring",
                  stiffness: 80,
                  damping: 20,
                  delay: i * 0.06,
                }}
              >
                <span className="absolute -left-6 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-[#00F5FF]/40 bg-[#061018] shadow-[0_0_20px_rgba(0,245,255,0.35)] sm:-left-12 sm:h-8 sm:w-8">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00F5FF] shadow-[0_0_10px_#00F5FF] sm:h-2 sm:w-2" />
                </span>
                <div className="min-w-0 rounded-3xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-xl transition active:border-[#6C63FF]/25 sm:p-8 hover:border-[#6C63FF]/25 hover:bg-white/[0.055]">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {job.title}
                      </h3>
                      <p className="text-sm font-medium text-[#6C63FF]">
                        {job.company}
                      </p>
                    </div>
                    <p className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-white/40 sm:text-xs">
                      {job.period}
                    </p>
                  </div>
                  <ul className="mt-5 space-y-2.5 text-sm text-white/65">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#00F5FF]"
                          aria-hidden
                        />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
