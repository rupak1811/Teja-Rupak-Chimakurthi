"use client";

import Image from "next/image";
import { Code2 } from "lucide-react";
import { getSkillIconUrl } from "@/lib/skill-icons";

type SkillIconProps = {
  label: string;
  size?: number;
  className?: string;
};

export function SkillIcon({ label, size = 20, className = "" }: SkillIconProps) {
  const src = getSkillIconUrl(label);

  if (!src) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white/55 ${className}`}
        style={{ width: size, height: size }}
        aria-hidden
      >
        <Code2 className="h-[55%] w-[55%]" strokeWidth={1.75} />
      </span>
    );
  }

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-md bg-white/[0.07] ring-1 ring-white/10 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <Image
        src={src}
        alt=""
        width={size}
        height={size}
        className="object-contain p-0.5"
        unoptimized
      />
    </span>
  );
}
