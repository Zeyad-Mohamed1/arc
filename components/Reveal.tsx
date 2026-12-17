"use client";

import { useEffect } from "react";

export function Reveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const showAll = () => elements.forEach((el) => el.classList.add("visible"));

    if (typeof IntersectionObserver === "undefined") {
      showAll();
      return;
    }

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      showAll();
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    elements.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return null;
}