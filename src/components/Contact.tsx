"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, Send } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { profile } from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";

export function Contact() {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `Portfolio contact from ${name || "visitor"}`,
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      e.currentTarget.reset();
      setStatus("sent");
      window.setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-[max(7rem,calc(5.5rem+env(safe-area-inset-top,0px)))] px-page pb-[max(7rem,env(safe-area-inset-bottom,0px)+1.5rem)] pt-16 sm:pb-28 sm:pt-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#00F5FF]">
            Contact
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Let&apos;s build what&apos;s next
          </h2>
          <p className="mt-3 max-w-xl text-sm text-white/55">
            If anyone wants to send project details or anything, they can mail me at{" "}
            <a
              href="mailto:rupakchimakurthi1811@gmail.com"
              className="font-medium text-white/85 transition hover:text-[#00F5FF]"
            >
              rupakchimakurthi1811@gmail.com
            </a>
            .
          </p>
        </Reveal>

        <div className="mt-10 grid min-w-0 gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal delay={0.05}>
            <div className="space-y-3 rounded-3xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-xl sm:space-y-4 sm:p-8">
              <a
                href={`mailto:${profile.email}`}
                className="flex min-h-[3.25rem] touch-manipulation items-center gap-3 rounded-2xl border border-white/[0.06] bg-black/20 p-3 transition active:border-[#00F5FF]/35 sm:min-h-0 sm:gap-4 sm:p-4 hover:border-[#00F5FF]/35"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00F5FF]/15 text-[#00F5FF]">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-wider text-white/40">
                    Email
                  </p>
                  <p className="break-all text-sm font-medium text-white/90 sm:break-normal">
                    {profile.email}
                  </p>
                </div>
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="flex min-h-[3.25rem] touch-manipulation items-center gap-3 rounded-2xl border border-white/[0.06] bg-black/20 p-3 transition active:border-[#6C63FF]/35 sm:min-h-0 sm:gap-4 sm:p-4 hover:border-[#6C63FF]/35"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#6C63FF]/15 text-[#6C63FF]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/40">
                    Phone
                  </p>
                  <p className="text-sm font-medium text-white/90">
                    {profile.phone}
                  </p>
                </div>
              </a>
              <div className="flex gap-3 pt-1 sm:pt-2">
                <Link
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 touch-manipulation items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/80 transition active:border-[#00F5FF]/40 sm:h-11 sm:w-11 hover:border-[#00F5FF]/40 hover:text-white"
                  aria-label="GitHub"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-5 w-5 fill-current"
                  >
                    <path d="M12 0.296a12 12 0 0 0-3.79 23.39c0.6 0.11 0.82-0.26 0.82-0.58 0-0.29-0.01-1.05-0.02-2.07-3.34 0.73-4.04-1.61-4.04-1.61-0.55-1.39-1.33-1.76-1.33-1.76-1.09-0.74 0.08-0.73 0.08-0.73 1.2 0.09 1.84 1.24 1.84 1.24 1.08 1.84 2.82 1.31 3.51 1 0.11-0.78 0.42-1.31 0.76-1.61-2.67-0.3-5.47-1.34-5.47-5.95 0-1.31 0.47-2.38 1.24-3.22-0.12-0.3-0.54-1.52 0.12-3.16 0 0 1.01-0.32 3.3 1.23a11.49 11.49 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23 0.66 1.64 0.24 2.86 0.12 3.16 0.77 0.84 1.24 1.91 1.24 3.22 0 4.62-2.81 5.64-5.49 5.94 0.43 0.37 0.82 1.1 0.82 2.22 0 1.6-0.01 2.89-0.01 3.28 0 0.32 0.22 0.7 0.82 0.58A12 12 0 0 0 12 0.296z" />
                  </svg>
                </Link>
                <Link
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 touch-manipulation items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/80 transition active:border-[#6C63FF]/40 sm:h-11 sm:w-11 hover:border-[#6C63FF]/40 hover:text-white"
                  aria-label="LinkedIn"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-5 w-5 fill-current"
                  >
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-0.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.95v5.66H9.35V9h3.42v1.56h0.05c0.48-0.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C0.79 0 0 0.77 0 1.72v20.56C0 23.23 0.79 24 1.77 24h20.46c0.98 0 1.77-0.77 1.77-1.72V1.72C24 0.77 23.21 0 22.23 0z" />
                  </svg>
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <motion.form
              onSubmit={submit}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 90, damping: 20 }}
              className="rounded-3xl border border-white/[0.08] bg-white/[0.05] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8"
              suppressHydrationWarning
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-1">
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/45">
                    Name
                  </span>
                  <input
                    name="name"
                    required
                    suppressHydrationWarning
                    className="min-h-12 w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-base text-white outline-none ring-0 transition placeholder:text-white/30 sm:min-h-0 sm:text-sm focus:border-[#00F5FF]/45 focus:shadow-[0_0_24px_rgba(0,245,255,0.12)]"
                    placeholder="Your name"
                  />
                </label>
                <label className="block sm:col-span-1">
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/45">
                    Email
                  </span>
                  <input
                    name="email"
                    type="email"
                    required
                    suppressHydrationWarning
                    className="min-h-12 w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-base text-white outline-none transition placeholder:text-white/30 sm:min-h-0 sm:text-sm focus:border-[#6C63FF]/45 focus:shadow-[0_0_24px_rgba(108,99,255,0.15)]"
                    placeholder="you@example.com"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/45">
                    Message
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    suppressHydrationWarning
                    className="min-h-[7.5rem] w-full resize-y rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-base text-white outline-none transition placeholder:text-white/30 sm:text-sm focus:border-[#00F5FF]/45"
                    placeholder="Tell me about your project or role…"
                  />
                </label>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex min-h-12 w-full touch-manipulation items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00F5FF] to-[#2ec5ff] px-6 py-3 text-sm font-semibold text-[#021018] shadow-[0_0_28px_rgba(0,245,255,0.3)] transition active:brightness-95 sm:w-auto sm:min-h-11 hover:brightness-110"
                >
                  {status === "sending" ? "Sending..." : "Send message"}
                  <Send className="h-4 w-4" />
                </button>
                {status === "sent" ? (
                  <span className="text-xs text-[#00F5FF]">
                    Message sent to {profile.email}
                  </span>
                ) : null}
                {status === "error" ? (
                  <span className="text-xs text-rose-300">
                    Could not send message. Please email me directly at{" "}
                    {profile.email}.
                  </span>
                ) : null}
              </div>
            </motion.form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
