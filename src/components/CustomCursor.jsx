import { useEffect, useRef } from "react";
import "./Cursor.css";

export default function CustomCursor() {
  const cursor = useRef(null);
  useEffect(() => {
    const dot = cursor.current;
    const query = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let events;
    function hide() {
      dot.hidden = true;
      document.documentElement.classList.remove("tracking");
    }
    function move(event) {
      if (event.pointerType !== "mouse" || event.target.closest("dialog, input, textarea, label")) {
        hide();
        return;
      }
      const action = event.target.closest("a, button, summary");
      const label = action?.dataset.cursor || "";
      if (dot.hidden) {
        dot.hidden = false;
        document.documentElement.classList.add("tracking");
      }
      dot.style.transform = "translate3d(" + event.clientX + "px," + event.clientY + "px,0)";
      if (dot.textContent !== label) dot.textContent = label;
      dot.classList.toggle("hovering", Boolean(action));
    }
    function sync() {
      events?.abort();
      hide();
      if (!query.matches) return;
      events = new AbortController();
      const options = { signal: events.signal, passive: true };
      window.addEventListener("pointermove", move, options);
      window.addEventListener("blur", hide, options);
      window.addEventListener("keydown", hide, options);
      window.addEventListener("scroll", hide, options);
      document.addEventListener("pointerleave", hide, options);
      document.addEventListener("click", hide, options);
    }
    sync();
    query.addEventListener("change", sync);
    return () => {
      events?.abort();
      query.removeEventListener("change", sync);
      hide();
    };
  }, []);

  return <div className="cursor meta" hidden aria-hidden="true" ref={cursor} />;
}
