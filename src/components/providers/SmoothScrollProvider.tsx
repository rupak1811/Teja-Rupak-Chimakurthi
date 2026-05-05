"use client";

import Lenis from "lenis";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type LenisContextValue = {
  lenis: Lenis | null;
  scrollToHash: (hash: string, offset?: number) => void;
};

const LenisContext = createContext<LenisContextValue | null>(null);

export function useLenisNav() {
  const ctx = useContext(LenisContext);
  if (!ctx) {
    throw new Error("useLenisNav must be used within SmoothScrollProvider");
  }
  return ctx;
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  const scrollToHash = useCallback(
    (hash: string, offset = -88) => {
      const id = hash.replace(/^#/, "");
      const el = document.getElementById(id);
      if (!el) return;
      if (lenis) {
        lenis.scrollTo(el, { offset, lerp: 0.12 });
      } else {
        const top = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    },
    [lenis],
  );

  useEffect(() => {
    const instance = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    setLenis(instance);

    let raf = 0;
    const tick = (time: number) => {
      instance.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  const value = useMemo(
    () => ({ lenis, scrollToHash }),
    [lenis, scrollToHash],
  );

  return (
    <LenisContext.Provider value={value}>{children}</LenisContext.Provider>
  );
}
