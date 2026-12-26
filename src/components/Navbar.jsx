import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "./Navbar.css";

const links = [
  ["Work", "projects"],
  ["About", "about"],
  ["Experience", "education"],
  ["Stack", "skills"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const header = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    const root = header.current;
    const sections = Array.from(document.querySelectorAll("main > section[id]"));
    function update() {
      root.classList.toggle("scrolled", window.scrollY > 16);
      const current = sections.findLast(section => section.getBoundingClientRect().top <= window.innerHeight * .35);
      setActive(current?.id === "achievements" ? "skills" : current?.id ?? "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!header.current.contains(event.target) || window.innerWidth > 760) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    window.addEventListener("resize", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      window.removeEventListener("resize", dismiss);
    };
  }, [open]);

  const current = id => active === id ? "location" : undefined;
  return (
    <header ref={header} className="site-header" data-open={open}>
      <nav className="wrap" aria-label="Main" onKeyDown={event => {
        if (event.key === "Escape" && open) {
          toggle.current.focus();
          setOpen(false);
        }
      }} onClick={event => {
        if (event.target.closest("a")) setOpen(false);
      }}>
        <a className="wordmark" href="#hero" aria-label="Dnyanu, home">Dnyanu<span className="accent">.</span></a>
        <button type="button" ref={toggle} className="menu-toggle" aria-controls="navigation"
          aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <div className="nav-links" id="navigation">
          {links.map(([name, id]) => (
            <a key={id} href={"#" + id} aria-current={current(id)}>
              <span>{name}</span><span aria-hidden="true">{name}</span>
            </a>
          ))}
        </div>
        <a href="#contact" className="talk pill" aria-current={current("contact")}>
          Let's talk <ArrowUpRight aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
