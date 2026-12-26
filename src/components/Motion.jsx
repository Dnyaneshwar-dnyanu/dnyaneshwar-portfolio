import { useEffect } from "react";
import "lenis/dist/lenis.css";
import CustomCursor from "./CustomCursor";

export default function Motion() {
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: no-preference)");
    let dispose;
    let mounted = true;
    function sync() {
      dispose?.();
      dispose = null;
      if (!preference.matches) return;
      import("./scrollMotion").then(({ activateScrollMotion }) => {
        if (mounted && preference.matches && !dispose) dispose = activateScrollMotion();
      }).catch(() => { /* Content is readable without scroll effects. */ });
    }
    preference.addEventListener("change", sync);
    sync();
    return () => {
      mounted = false;
      dispose?.();
      preference.removeEventListener("change", sync);
    };
  }, []);
  return <CustomCursor />;
}
