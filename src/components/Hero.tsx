"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { profile } from "@/lib/site-data";
import { TypedLine } from "@/components/TypedLine";
import { useLenisNav } from "@/components/providers/SmoothScrollProvider";

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollToHash } = useLenisNav();

  return (
    <section
      id="hero"
      className="relative flex min-h-dvh flex-col items-center justify-center px-page pb-20 pt-[max(6.5rem,calc(env(safe-area-inset-top,0px)+5.25rem))] sm:pb-24 sm:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(0,245,255,0.15),transparent)]" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl min-w-0 flex-col items-center gap-8 sm:gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <motion.div
          className="flex max-w-xl flex-col items-center text-center lg:items-start lg:text-left"
          initial={reduce ? false : { opacity: 0, x: -28 }}
          animate={reduce ? undefined : { opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 22, delay: 0.05 }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#00F5FF]/90">
            Crafted systems
          </p>
          <h1 className="text-balance text-[clamp(1.65rem,6vw+0.85rem,3rem)] font-semibold leading-tight tracking-tight sm:text-5xl lg:text-[2.75rem] lg:leading-[1.1]">
            <span className="text-white">Teja Rupak </span>
            <span className="bg-gradient-to-r from-[#00F5FF] to-[#6C63FF] bg-clip-text text-transparent">
              Chimakurthi
            </span>
          </h1>
          <div className="mt-4 min-h-[3.25rem] text-base text-white/75 sm:min-h-[2.5rem] sm:text-lg md:text-xl">
            <TypedLine text={profile.typingLine} />
          </div>
          <p className="mt-4 flex max-w-[22rem] items-start justify-center gap-2 text-center text-sm leading-snug text-white/50 sm:max-w-none sm:items-center sm:text-base lg:justify-start lg:text-left">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6C63FF] sm:mt-0" aria-hidden />
            <span className="text-pretty">{profile.location}</span>
          </p>
          <div className="mt-8 flex w-full max-w-md flex-col items-stretch gap-3 sm:max-w-none sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
            <button
              type="button"
              onClick={() => scrollToHash("#projects")}
              className="min-h-12 w-full touch-manipulation rounded-full bg-gradient-to-r from-[#00F5FF] to-[#2ec5ff] px-6 py-3 text-center text-sm font-semibold text-[#021018] shadow-[0_0_32px_rgba(0,245,255,0.35)] transition active:brightness-95 sm:w-auto sm:min-h-11 hover:brightness-110"
            >
              View projects
            </button>
            <Link
              href={profile.resumePath}
              download
              className="flex min-h-12 w-full touch-manipulation items-center justify-center rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-center text-sm font-medium text-white backdrop-blur-md transition active:bg-white/[0.08] sm:w-auto sm:min-h-11 hover:border-[#6C63FF]/50 hover:bg-white/[0.08]"
            >
              Download resume
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="relative flex shrink-0 justify-center"
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 70, damping: 18, delay: 0.12 }}
        >
          <div className="relative h-[min(70vw,280px)] w-[min(70vw,280px)] min-[400px]:h-[min(72vw,300px)] min-[400px]:w-[min(72vw,300px)] sm:h-[300px] sm:w-[300px]">
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, #00F5FF, #6C63FF, #22d3ee, #a78bfa, #00F5FF)",
              }}
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <motion.div
              className="absolute inset-[5px] z-10 overflow-hidden rounded-full border border-white/10 bg-[#050b14] p-2 shadow-[0_20px_80px_rgba(0,0,0,0.55)]"
              animate={
                reduce
                  ? undefined
                  : { y: [0, -10, 0], rotate: [0, 0.6, 0, -0.6, 0] }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-b from-white/10 to-transparent">
                <Image
                  src={profile.imagePath}
                  alt={profile.name}
                  fill
                  priority
                  sizes="(max-width: 480px) 70vw, (max-width: 1024px) 45vw, 300px"
                  className="object-cover object-top"
                />
              </div>
            </motion.div>
            <div className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-[radial-gradient(circle,rgba(0,245,255,0.2),transparent_65%)] blur-2xl" />
          </div>
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom,0px))] left-1/2 hidden h-10 w-6 -translate-x-1/2 rounded-full border border-white/15 sm:block"
        animate={reduce ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="mx-auto mt-2 h-1.5 w-1.5 rounded-full bg-[#00F5FF] shadow-[0_0_12px_#00F5FF]" />
      </motion.div>
    </section>
  );
}
