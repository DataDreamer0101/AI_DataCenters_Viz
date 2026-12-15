"use client";
import { useEffect } from "react";

// Sections start blurred and faded, then sharpen as they scroll into view.
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); } });
    }, { threshold: 0.06 });
    document.querySelectorAll("main .section").forEach((s) => {
      s.classList.add("reveal");
      if (s.getBoundingClientRect().top < window.innerHeight * 0.85) s.classList.add("in-view"); else io.observe(s);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
