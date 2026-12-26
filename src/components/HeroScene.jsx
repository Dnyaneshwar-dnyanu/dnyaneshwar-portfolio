import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function HeroScene() {
  const frame = useRef(null);
  const scene = useRef(null);
  const [playing, setPlaying] = useState(null);

  useEffect(() => {
    const query = matchMedia("(min-width: 761px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let cancelled = false;
    let request;
    function stop() {
      cancelled = true;
      cancelAnimationFrame(request);
      scene.current?.dispose();
      scene.current = null;
    }
    function sync() {
      stop();
      setPlaying(null);
      if (!query.matches || navigator.connection?.saveData) return;
      cancelled = false;
      request = requestAnimationFrame(async () => {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
        if (!gl) return;
        try {
          const { createSculpture } = await import("./sculpture");
          if (cancelled || scene.current) return;
          scene.current = createSculpture(frame.current, canvas, gl);
          setPlaying(true);
        } catch {
          // The static render stays visible if the module or GPU is unavailable.
          stop();
        }
      });
    }
    sync();
    query.addEventListener("change", sync);
    return () => {
      stop();
      query.removeEventListener("change", sync);
    };
  }, []);

  return (
    <>
      <div className="sculpture" ref={frame} aria-hidden="true">
        <img src="/sculpture.webp" srcSet="/sculpture-compact.webp 360w, /sculpture-small.webp 640w, /sculpture.webp 1200w" sizes="(max-width: 480px) min(81vw, 37svh), (max-width: 760px) min(84vw, 42svh), (max-aspect-ratio: 4/5) 55vw, min(49vw, 77svh)" alt="" width="1200" height="1200" fetchPriority="high" />
      </div>
      {playing !== null &&
        <button className="motion-toggle" type="button" aria-label={playing ? "Pause sculpture" : "Play sculpture"}
          onClick={() => {
            scene.current?.play(!playing);
            setPlaying(!playing);
          }}>
          {playing ? <Pause size={15} /> : <Play size={15} />}
        </button>
      }
    </>
  );
}
