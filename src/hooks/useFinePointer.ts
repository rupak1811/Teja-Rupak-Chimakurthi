"use client";

import { useEffect, useState } from "react";

/** True when primary input is precise (mouse/trackpad), false for touch-first devices. */
export function useFinePointer() {
  const [fine, setFine] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return fine;
}
