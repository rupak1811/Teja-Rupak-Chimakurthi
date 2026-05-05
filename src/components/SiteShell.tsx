"use client";

import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { MouseSpotlight } from "@/components/MouseSpotlight";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScrollProvider>
      <ScrollProgress />
      <MouseSpotlight />
      <CustomCursor />
      <Navbar />
      {children}
    </SmoothScrollProvider>
  );
}
