"use client";
import { useEffect, useState } from "react";

const LINKS = [["map", "Map"], ["growth", "Growth"], ["compute-power", "Compute vs power"], ["owners", "Owners"], ["grid", "Grid impact"], ["sustainability", "Sustainability"], ["chips", "Chips & cooling"], ["methods", "Methods"]];

export default function Nav() {
  const [active, setActive] = useState("");
  const [theme, setTheme] = useState("dark");

  useEffect(() => { setTheme(document.documentElement.dataset.theme || "dark"); }, []);

  useEffect(() => {
    const els = LINKS.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-35% 0px -60% 0px" });
    els.forEach((el) => io.observe(el));
    const onScroll = () => { if (window.scrollY < 250) setActive(""); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme-v2", next); } catch (e) {}
  };

  return (
    <nav className="nav">
      <a className="brand" href="#top">AI Data Centers</a>
      <div className="links">
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setActive(id)}>{label}</a>
        ))}
      </div>
      <button className="theme-btn" onClick={toggle} aria-label="Switch between light and dark theme">{theme === "dark" ? "☀ Light" : "☾ Dark"}</button>
    </nav>
  );
}
