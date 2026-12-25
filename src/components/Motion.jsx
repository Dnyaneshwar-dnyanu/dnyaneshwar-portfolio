import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import CustomCursor from "./CustomCursor";

gsap.registerPlugin(ScrollTrigger);

function revealSections(desktop) {
  const elements = document.querySelectorAll(
    "section h2, .stack-row, .award-list > *, .archive button, .story p:not(.meta), .project-copy, .contact-form"
  );
  for (const element of elements) {
    gsap.from(element, {
      y: desktop ? 32 : 16, opacity: 0, ease: "power3.out",
      duration: desktop ? .7 : .45, clearProps: "transform,opacity",
      scrollTrigger: { trigger: element, start: "top 97%", once: true },
    });
  }
  for (const article of document.querySelectorAll(".feature")) {
    const reveal = gsap.timeline({
      scrollTrigger: { trigger: article, start: "top 92%", once: true },
      defaults: { ease: "power3.out" },
    });
    reveal.from(article.querySelector(".cover-art"), {
      clipPath: "inset(0 0 100% 0)", duration: desktop ? .95 : .55, clearProps: "clipPath",
    });
    reveal.from(article.querySelector(".cover img"), {
      scale: 1.12, duration: 1.1, clearProps: "transform",
    }, 0);
    reveal.from(article.querySelector(".project-index span"), { yPercent: 110, duration: .65 }, .28);
  }
}

function desktopMotion() {
  // Only smooth wheel input. Browser fragment navigation owns history and focus.
  const lenis = new Lenis({
    lerp: .115,
    prevent: element => element.matches("textarea, dialog, .nav-links"),
  });
  const tick = time => lenis.raf(time * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.fromTo(".portrait img", { yPercent: -4, scale: 1.1 }, {
    yPercent: 4, ease: "none",
    scrollTrigger: { trigger: ".portrait", start: "top bottom", end: "bottom top", scrub: true },
  });
  gsap.to(".work-title svg", {
    rotate: 45, ease: "none",
    scrollTrigger: { trigger: ".work-title", start: "top bottom", end: "bottom top", scrub: true },
  });

  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}

export default function Motion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add({
      desktop: "(min-width: 761px) and (hover: hover) and (pointer: fine)",
      motion: "(prefers-reduced-motion: no-preference)",
    }, ({ conditions }) => {
      if (!conditions.motion) return;
      revealSections(conditions.desktop);
      if (conditions.desktop) return desktopMotion();
    });
    // Expanding a certificate or resizing a form shifts the later triggers.
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(document.querySelector("main"));
    return () => {
      observer.disconnect();
      media.revert();
    };
  }, []);
  return <CustomCursor />;
}
