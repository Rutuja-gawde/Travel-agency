"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Fade-in on scroll for every element with className "rv"
export default function RevealInit() {
  const path = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".rv:not(.in)").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + "ms"; io.observe(el); });
    return () => io.disconnect();
  }, [path]);
  return null;
}
