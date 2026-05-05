"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, profile } from "@/lib/site-data";
import { useLenisNav } from "@/components/providers/SmoothScrollProvider";

export function Navbar() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollToHash } = useLenisNav();

  useMotionValueEvent(scrollY, "change", (y) => {
    setSolid(y > 48);
  });

  const go = (href: string) => {
    setOpen(false);
    scrollToHash(href);
  };

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-[60] px-page pt-[max(0.75rem,env(safe-area-inset-top,0px))]"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
    >
      <nav
        className={`mx-auto flex max-w-6xl min-w-0 items-center justify-between gap-2 rounded-2xl border px-3 py-2.5 transition-[background,box-shadow,border-color] duration-300 sm:gap-4 sm:px-6 sm:py-3 ${
          solid
            ? "border-white/12 bg-white/[0.06] shadow-[0_8px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            : "border-white/[0.07] bg-white/[0.03] backdrop-blur-md"
        }`}
      >
        <button
          type="button"
          onClick={() => go("#hero")}
          className="group min-h-11 min-w-0 flex-1 touch-manipulation text-left sm:flex-none"
        >
          <span className="block truncate text-sm font-semibold tracking-tight text-white">
            {profile.shortName}
          </span>
          <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-white/45">
            Portfolio
          </span>
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <button
                type="button"
                onClick={() => go(l.href)}
                className="touch-manipulation rounded-full px-3 py-2 text-sm text-white/70 transition sm:py-1.5 hover:bg-white/[0.06] hover:text-white"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href={profile.resumePath}
            download
            className="hidden touch-manipulation rounded-full border border-white/15 bg-white/[0.04] px-3 py-2 text-sm text-white/85 transition hover:border-[#00F5FF]/40 hover:text-white sm:inline-flex sm:items-center sm:justify-center"
          >
            Résumé
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 max-h-[min(70dvh,calc(100dvh-5.5rem))] max-w-6xl overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#050b18]/95 p-3 shadow-2xl backdrop-blur-xl sm:p-4 md:hidden"
        >
          <ul className="flex flex-col gap-0.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <button
                  type="button"
                  className="min-h-12 w-full touch-manipulation rounded-xl px-3 py-3 text-left text-sm text-white/80 active:bg-white/[0.08] sm:py-2.5"
                  onClick={() => go(l.href)}
                >
                  {l.label}
                </button>
              </li>
            ))}
            <li>
              <Link
                href={profile.resumePath}
                download
                className="mt-0.5 flex min-h-12 touch-manipulation items-center rounded-xl px-3 py-3 text-sm text-[#00F5FF] active:bg-white/[0.06]"
                onClick={() => setOpen(false)}
              >
                Download résumé
              </Link>
            </li>
          </ul>
        </motion.div>
      ) : null}
    </motion.header>
  );
}
