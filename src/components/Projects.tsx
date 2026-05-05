"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Brain,
  Cloud,
  Layers,
  Smartphone,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { projects } from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";
import { useFinePointer } from "@/hooks/useFinePointer";
import type { ReactNode } from "react";
import { useRef } from "react";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const reduce = useReducedMotion();
  const finePointer = useFinePointer();
  const isFeatured = project.featured;
  const isPrimaryFeatured = project.id === "90heal-ai-coach";
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(mx, { stiffness: 260, damping: 24 });
  const ry = useSpring(my, { stiffness: 260, damping: 24 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || reduce || !finePointer) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    mx.set(py * -10);
    my.set(px * 10);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 36 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        rotateX: reduce || !finePointer ? 0 : rx,
        rotateY: reduce || !finePointer ? 0 : ry,
        transformPerspective: finePointer ? 900 : undefined,
      }}
      animate={
        reduce || !isPrimaryFeatured
          ? undefined
          : { y: [0, -6, 0] }
      }
      transition={
        reduce || !isPrimaryFeatured
          ? {
              type: "spring",
              stiffness: 70,
              damping: 18,
              delay: index * 0.08,
            }
          : {
              y: {
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.15,
              },
              opacity: { duration: 0.45, ease: "easeOut" },
            }
      }
      className={`group relative min-w-0 rounded-3xl border bg-white/4.5 p-5 backdrop-blur-xl transition-shadow duration-300 sm:p-8 ${
        isPrimaryFeatured
          ? "border-[#00F5FF]/35 shadow-[0_0_0_1px_rgba(0,245,255,0.18),0_28px_100px_rgba(0,0,0,0.5)] lg:col-span-2 lg:p-10"
          : isFeatured
            ? "border-white/15 shadow-[0_20px_70px_rgba(0,0,0,0.42)]"
          : "border-white/9 shadow-[0_24px_80px_rgba(0,0,0,0.4)]"
      } active:border-[#00F5FF]/25 hover:border-[#00F5FF]/25 hover:shadow-[0_0_60px_rgba(108,99,255,0.18)]`}
    >
      <div
        className={`pointer-events-none absolute inset-0 rounded-3xl bg-linear-to-br from-[#00F5FF]/7 via-transparent to-[#6C63FF]/8 transition ${
          isFeatured ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      />
      {isPrimaryFeatured ? (
        <div className="pointer-events-none absolute -inset-px rounded-3xl bg-linear-to-r from-[#00F5FF]/20 via-transparent to-[#6C63FF]/20 blur-sm" />
      ) : null}

      <div className="relative">
        <div className="mb-4 flex flex-wrap items-center gap-2.5">
          {isFeatured ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00F5FF]/45 bg-[#00F5FF]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#9ef8ff]">
              <Sparkles className="h-3.5 w-3.5" />
              Featured Project
            </span>
          ) : null}
          <span className="rounded-full border border-white/15 bg-black/25 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-white/65">
            {project.category}
          </span>
          {isPrimaryFeatured ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6C63FF]/40 bg-[#6C63FF]/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#c8c4ff]">
              <Brain className="h-3.5 w-3.5" />
              AI + Cloud + Mobile
            </span>
          ) : null}
        </div>

        {isPrimaryFeatured ? (
          <div className="mb-5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00F5FF]/30 bg-black/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#9ef8ff]">
              <Brain className="h-3.5 w-3.5" />
              AI
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6C63FF]/35 bg-black/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#cbc8ff]">
              <Cloud className="h-3.5 w-3.5" />
              Cloud
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/75">
              <Smartphone className="h-3.5 w-3.5" />
              Mobile
            </span>
          </div>
        ) : null}

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-black/25 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-white/65"
            >
              {t}
            </span>
          ))}
        </div>
        <h3 className="mt-4 text-xl font-semibold text-white">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/60">
          {project.description}
        </p>
        <ul className="mt-4 space-y-1.5 text-sm text-white/55">
          {project.bullets.map((b) => (
            <li key={b}>— {b}</li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

function ProjectSection({
  title,
  subtitle,
  icon,
  items,
  featured = false,
}: {
  title: string;
  subtitle: string;
  icon: ReactNode;
  items: (typeof projects)[number][];
  featured?: boolean;
}) {
  return (
    <Reveal className="mt-10 sm:mt-12">
      <div className="mb-5 flex items-center gap-3 sm:mb-6">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/14 bg-white/6 text-[#9ef8ff]">
          {icon}
        </span>
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {title}
          </h3>
          <p className="text-xs text-white/50 sm:text-sm">{subtitle}</p>
        </div>
      </div>

      <div
        className="grid min-w-0 gap-6 sm:gap-8 lg:grid-cols-2"
      >
        {items.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </Reveal>
  );
}

export function Projects() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const featuredProjects = projects.filter((project) => project.section === "featured");
  const mobileProjects = projects.filter((project) => project.section === "mobile");
  const webApiProjects = projects.filter((project) => project.section === "web-api");

  return (
    <section
      id="projects"
      className="relative scroll-mt-[max(7rem,calc(5.5rem+env(safe-area-inset-top,0px)))] px-page py-16 sm:py-24"
    >
      <motion.div
        aria-hidden
        style={{ y: reduce ? 0 : parallaxY }}
        className="pointer-events-none absolute inset-x-0 top-16 z-1 mx-auto h-64 max-w-5xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,245,255,0.12),rgba(108,99,255,0.08),transparent_68%)] blur-3xl"
      />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#6C63FF]">
            Projects
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Selected builds
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-white/55">
            AI + cloud + mobile systems, real-time media pipelines, and full-stack
            product engineering.
          </p>
        </Reveal>
        <ProjectSection
          title="Featured Projects"
          subtitle="Highest impact builds prioritized by AI, cloud depth, and production complexity."
          icon={<Sparkles className="h-4 w-4" />}
          items={featuredProjects}
          featured
        />

        <ProjectSection
          title="Mobile Applications"
          subtitle="Cross-platform and native-first products for healthcare, careers, and team productivity."
          icon={<Smartphone className="h-4 w-4" />}
          items={mobileProjects}
        />

        <ProjectSection
          title="Web & API Projects"
          subtitle="API-driven apps and frontend-heavy implementations with polished UX and robust async behavior."
          icon={<Layers className="h-4 w-4" />}
          items={webApiProjects}
        />

        <Reveal className="mt-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/6 px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-white/60">
            <WandSparkles className="h-3.5 w-3.5 text-[#9ef8ff]" />
            Ordered by impact: AI · Cloud · Full Stack · Mobile · Mini Apps
          </div>
        </Reveal>
      </div>
    </section>
  );
}
