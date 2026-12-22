"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { CHAPTERS } from "@/data/editions-winter2026";
import { LineGridOverlay } from "./LineGridOverlay";

export function HeroSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const parallaxLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = parallaxLayerRef.current;
    if (!layer) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const clamp = (value: number, min: number, max: number) =>
      Math.min(max, Math.max(min, value));

    const applyParallax = () => {
      frame = 0;
      if (reducedMotion.matches) {
        layer.style.transform = "";
        return;
      }
      // Damped follow with hard 14px / 10px caps; no CSS transition means no
      // trailing ghost frames while the pointer moves.
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      const x = clamp(currentX * -14, -14, 14);
      const y = clamp(currentY * -10, -10, 10);
      layer.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(1.03)`;
      if (
        Math.abs(targetX - currentX) > 0.002 ||
        Math.abs(targetY - currentY) > 0.002
      ) {
        frame = window.requestAnimationFrame(applyParallax);
      }
    };

    const handleMove = (e: MouseEvent) => {
      if (reducedMotion.matches) return;
      targetX = clamp((e.clientX / window.innerWidth - 0.5) * 2, -1, 1);
      targetY = clamp((e.clientY / window.innerHeight - 0.5) * 2, -1, 1);
      if (!frame) frame = window.requestAnimationFrame(applyParallax);
    };

    const handleMotionPreference = () => {
      if (!reducedMotion.matches) {
        if (!frame) frame = window.requestAnimationFrame(applyParallax);
        return;
      }
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      targetX = 0;
      targetY = 0;
      currentX = 0;
      currentY = 0;
      layer.style.transform = "";
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    reducedMotion.addEventListener("change", handleMotionPreference);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      reducedMotion.removeEventListener("change", handleMotionPreference);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="top"
      data-surface="dark"
      data-chapter="hero"
      data-hero-motion
      className="hero-motion-root relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-night-moss px-4 pt-[calc(var(--header-height)+1.25rem)] pb-14 text-paper sm:px-6"
    >
      {/* Full-bleed Renaissance Creation painting split into scroll-driven depth layers.
          Each layer is a real baked-alpha cutout (clouds / hands / bird / skateboard)
          on the same full-canvas coordinates, so they rest pixel-perfect and separate
          as --hero-progress advances. */}
      <div
        ref={parallaxLayerRef}
        className="hero-pointer-layer pointer-events-none absolute inset-[-24px]"
      >
        <div
          aria-hidden="true"
          data-hero-layer="background"
          className="hero-art-layer hero-art-base"
        />
        <div
          aria-hidden="true"
          data-hero-layer="clouds"
          className="hero-art-layer hero-art-clouds"
        />
        <div
          aria-hidden="true"
          data-hero-layer="left-hand"
          className="hero-art-layer hero-art-hand-left"
        />
        <div
          aria-hidden="true"
          data-hero-layer="right-hand"
          className="hero-art-layer hero-art-hand-right"
        />
        <div
          aria-hidden="true"
          data-hero-layer="bird"
          className="hero-art-layer hero-art-bird"
        />
        <div
          aria-hidden="true"
          data-hero-layer="skateboard"
          className="hero-art-layer hero-art-skateboard"
        />
      </div>
      <span className="sr-only">
        Two Renaissance figures in white and crimson robes reaching toward each
        other, holding a pink coffee cup and pink shopping bags above a
        skateboard.
      </span>

      {/* Balanced radial vignette so the center title frame reads effortlessly */}
      <div
        aria-hidden="true"
        className="hero-motion-vignette pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,18,14,0.44)_0%,rgba(16,18,14,0.22)_48%,rgba(16,18,14,0.62)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-night-deep/65 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night-deep/75 to-transparent"
      />

      {/* Leonardo-notebook construction geometry */}
      <div
        aria-hidden="true"
        className="hero-motion-grid pointer-events-none absolute inset-0"
      >
        <LineGridOverlay
          tone="light"
          className="absolute inset-0 opacity-65 sm:opacity-75"
        />
      </div>

      {/* Iconic subtle film grain */}
      <div
        aria-hidden="true"
        className="edition-grain hero-motion-grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
      />

      {/* Center thin-lined title-page frame */}
      <div className="hero-motion-content relative z-[var(--z-content)] w-full max-w-[420px] sm:max-w-[460px]">
        {/* Architectural hairline corner ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -left-2 h-4 w-4 border-t border-l border-paper/55"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -right-2 h-4 w-4 border-t border-r border-paper/55"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 -left-2 h-4 w-4 border-b border-l border-paper/55"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 border-b border-r border-paper/55"
        />

        <div className="hero-motion-frame rounded-[2px] border border-paper/38 bg-night-olive/38 px-6 py-7 backdrop-blur-[6px] sm:px-9 sm:py-9">
          {/* Edition seal eyebrow */}
          <div className="mb-5 flex items-center justify-between gap-2 text-paper/80">
            <span className="edition-label">Winter ’26</span>
            <span className="h-[1px] flex-1 bg-paper/25" />
            <span className="edition-label font-mono tracking-[0.14em]">
              R26
            </span>
          </div>

          {/* Primary Title: The Ren(ai)ssance Edition */}
          <h1 className="group break-words text-center text-paper">
            <span className="edition-serif block text-[26px] tracking-[-0.02em] text-paper/92 sm:text-[30px]">
              The
            </span>
            <span className="edition-display -mt-1 block text-[38px] leading-[0.88] tracking-[-0.04em] min-[400px]:text-[44px] sm:text-[62px]">
              Ren
              <span className="edition-script relative mx-0.5 inline-block translate-y-[0.04em] text-[1.22em] font-normal text-paper transition-colors duration-[var(--duration-base)] group-hover:text-pink">
                ai
              </span>
              ssance
            </span>
            <span className="edition-serif mt-1 block text-[28px] tracking-[-0.015em] text-paper/92 sm:text-[34px]">
              Edition
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-5 max-w-[280px] text-center text-[13px] leading-[1.45] text-paper/88 sm:text-[14px]">
            A new world of commerce.
            <br />
            150+ product updates.
          </p>

          {/* Hairline divider */}
          <div className="my-6 h-px w-full bg-paper/22" />

          {/* Iconic 12-chapter Roman-numeral Table of Contents */}
          <nav aria-label="Edition chapters" className="hero-motion-toc">
            <ul className="space-y-1.5">
              {CHAPTERS.map((chapter, idx) => {
                const isHovered = hoveredId === chapter.id;
                return (
                  <li
                    key={chapter.id}
                    className="hero-motion-toc-row"
                    style={{ "--hero-row": idx } as React.CSSProperties}
                  >
                    <a
                      href={`#${chapter.id}`}
                      onMouseEnter={() => setHoveredId(chapter.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(chapter.id)}
                      onBlur={() => setHoveredId(null)}
                      className="group flex min-w-0 items-baseline gap-2.5 py-0.5 text-[13px] leading-[1.25] text-paper/88 transition-colors duration-[var(--duration-fast)] hover:text-paper sm:text-[14px]"
                    >
                      <span className="min-w-0 truncate font-medium tracking-[-0.01em]">
                        {chapter.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`toc-leader mb-[2px] flex-1 transition-opacity duration-[var(--duration-menu)] ${
                          isHovered ? "opacity-75" : "opacity-30"
                        }`}
                      />
                      <span className="edition-serif w-7 shrink-0 text-right text-[13px] text-paper/80 group-hover:text-paper">
                        {chapter.roman}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Subtle scroll prompt */}
          <div className="mt-6 flex items-center justify-center border-t border-paper/18 pt-4">
            <a
              href="#sidekick"
              className="edition-label inline-flex items-center gap-2 text-paper/85 transition-colors hover:text-white"
            >
              <span>Begin Chapter I</span>
              <ArrowDown className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom subtle caption */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-[var(--z-content)] hidden items-center justify-between px-8 text-[11px] tracking-[0.06em] text-paper/65 uppercase lg:flex">
        <span>Shopify Editions · Winter ’26</span>
        <span>XII Chapters · Scroll to explore</span>
      </div>
    </section>
  );
}
