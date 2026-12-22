"use client";

import { useEffect, useState } from "react";
import { CHAPTERS } from "@/data/editions-winter2026";

type SurfaceTheme = "dark" | "light";

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

function getPageBox(el: HTMLElement) {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { top, height: el.offsetHeight };
}

/**
 * Single rAF-driven scroll observer for the whole edition:
 * - writes progress custom properties for hero, TOC rail and chapter layers
 * - tracks the surface under the header and TOC to keep nav text legible
 * - tracks the active chapter for the fixed index
 * - clears inline motion values and skips updates when reduced motion is set
 */
export function useEditionsScrollMotion() {
  const [activeChapterId, setActiveChapterId] = useState<string>("sidekick");
  const [navTheme, setNavTheme] = useState<SurfaceTheme>("dark");
  const [indexTheme, setIndexTheme] = useState<SurfaceTheme>("dark");
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    let frame = 0;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const previousValues = new Map<Element, string>();

    const applyVar = (el: Element, name: string, value: string) => {
      const key = `${name}:${value}`;
      if (previousValues.get(el) === key) return;
      previousValues.set(el, key);
      (el as HTMLElement).style.setProperty(name, value);
    };

    const motionNodes = () =>
      document.querySelectorAll<HTMLElement>(
        "[data-hero-motion], [data-toc-motion], [data-scroll-motion]"
      );

    const clearMotionVars = () => {
      motionNodes().forEach((el) => {
        el.style.removeProperty("--hero-progress");
        el.style.removeProperty("--toc-wave");
        el.style.removeProperty("--motion-progress");
      });
      previousValues.clear();
    };

    const updateScrollMotion = () => {
      if (reducedMotion.matches) return;
      const y = window.scrollY;
      const vh = window.innerHeight;

      // Hero gets its own fast 0..1 progress (finishes within ~62% viewport
      // so the opening painting responds immediately to the first scroll).
      const hero = document.querySelector<HTMLElement>("[data-hero-motion]");
      if (hero) {
        const heroProgress = clamp01(y / Math.max(1, vh * 0.62)).toFixed(4);
        applyVar(hero, "--hero-progress", heroProgress);
      }

      // Fixed TOC rail: continuous -1..1 wave driven by scroll position
      // (one full cycle every two viewports) so title/list/footer layers
      // visibly drift in opposite directions without jumps.
      const toc = document.querySelector<HTMLElement>("[data-toc-motion]");
      if (toc) {
        const wave = Math.sin((y / Math.max(1, vh)) * Math.PI).toFixed(4);
        applyVar(toc, "--toc-wave", wave);
      }

      const nodes = document.querySelectorAll<HTMLElement>(
        "[data-scroll-motion]"
      );
      nodes.forEach((el) => {
        if (el.offsetWidth === 0 && el.offsetHeight === 0) return;
        const { top, height } = getPageBox(el);
        if (top + height < y - vh * 0.25 || top > y + vh * 1.25) return;
        const raw = (y + vh - top) / (vh + height);
        applyVar(el, "--motion-progress", clamp01(raw).toFixed(4));
      });
    };

    const updateFromScroll = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolledPastHero(y > window.innerHeight * 0.52);

      // Sample surface under header (top) and chapter index (bottom-left)
      const navSample = document
        .elementsFromPoint(Math.min(window.innerWidth / 2, 480), 32)
        .find((el) => el.hasAttribute("data-surface"));
      const navSurface = navSample?.getAttribute("data-surface");
      if (navSurface === "light" || navSurface === "dark") {
        setNavTheme(navSurface);
      }

      const indexSample = document
        .elementsFromPoint(110, window.innerHeight - 140)
        .find((el) => el.hasAttribute("data-surface"));
      const indexSurface = indexSample?.getAttribute("data-surface");
      if (indexSurface === "light" || indexSurface === "dark") {
        setIndexTheme(indexSurface);
      }

      // Active chapter tracking
      const mid = window.innerHeight * 0.42;
      let current = CHAPTERS[0]?.id ?? "sidekick";
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid) {
          current = ch.id;
        }
      }
      setActiveChapterId(current);
      updateScrollMotion();
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateFromScroll);
    };

    const handleMotionPreference = () => {
      if (reducedMotion.matches) {
        clearMotionVars();
      } else {
        scheduleUpdate();
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    reducedMotion.addEventListener("change", handleMotionPreference);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", handleMotionPreference);
    };
  }, []);

  return {
    activeChapterId,
    navTheme,
    indexTheme,
    scrolledPastHero,
  };
}
