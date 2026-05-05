"use client";

import { motion, useReducedMotion } from "framer-motion";
import { education, profile, skillGroups } from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";
import { SkillIcon } from "@/components/SkillIcon";

export function About() {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      className="relative scroll-mt-[max(7rem,calc(5.5rem+env(safe-area-inset-top,0px)))] px-page py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#6C63FF]">
            About
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Objective & craft
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal delay={0.05}>
            <div className="rounded-3xl border border-white/8 bg-white/5 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8">
              <p className="text-[0.9375rem] leading-relaxed text-white/75 sm:text-base">
                {profile.objective}
              </p>
              <p className="mt-5 text-[0.9375rem] leading-relaxed text-white/68 sm:text-base">
                I focus on building products that feel polished on the surface and
                resilient under the hood. My work spans frontend architecture,
                backend API design, cloud deployment, and AI integration.
              </p>
              <p className="mt-5 text-[0.9375rem] leading-relaxed text-white/68 sm:text-base">
                From AI coaching platforms to real-time media systems, I prioritize
                developer-quality engineering: clean code, scalable systems, and
                user-first experiences that ship fast without sacrificing quality.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-2xl font-semibold text-white">7+</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-white/45">
                    Projects shipped
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-2xl font-semibold text-white">3</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-white/45">
                    Core domains
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-2xl font-semibold text-white">End-to-End</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-white/45">
                    Ownership style
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-white/6 bg-black/20 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#00F5FF]/80">
                  Education
                </p>
                <p className="mt-2 text-lg font-medium text-white">
                  {education.degree}
                </p>
                <p className="mt-1 text-sm text-white/55">{education.school}</p>
                <div className="mt-3 flex flex-wrap gap-3 text-sm text-white/50">
                  <span>{education.period}</span>
                  <span className="rounded-full border border-white/10 bg-white/4 px-2.5 py-0.5 text-xs text-white/70">
                    CGPA {education.cgpa}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-white/8 bg-white/4 p-5 backdrop-blur-xl sm:p-8">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
                Skills
              </h3>
              <div className="mt-6 space-y-6">
                {skillGroups.map((group, gi) => (
                  <div key={group.label}>
                    <p className="text-xs font-medium uppercase tracking-wider text-white/35">
                      {group.label}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((skill, si) => (
                        <motion.span
                          key={skill}
                          initial={reduce ? false : { opacity: 0, scale: 0.92 }}
                          whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            type: "spring",
                            stiffness: 200,
                            damping: 18,
                            delay: gi * 0.04 + si * 0.02,
                          }}
                          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-linear-to-br from-white/8 to-transparent py-1.5 pl-1.5 pr-3 text-[11px] font-medium text-white/85 shadow-[0_0_20px_rgba(0,245,255,0.06)] transition active:border-[#00F5FF]/35 sm:py-2 sm:pl-2 sm:pr-3.5 sm:text-xs hover:border-[#00F5FF]/35 hover:shadow-[0_0_24px_rgba(108,99,255,0.2)]"
                          title={skill}
                        >
                          <SkillIcon label={skill} size={22} className="rounded-full" />
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
