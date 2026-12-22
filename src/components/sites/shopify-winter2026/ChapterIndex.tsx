"use client";

import React from "react";
import { CHAPTERS } from "@/data/editions-winter2026";

interface ChapterIndexProps {
  activeChapterId: string;
  theme: "dark" | "light";
  visible: boolean;
}

/**
 * Fixed left-rail chapter index mirroring the Shopify Editions Winter '26
 * sidebar: book-cover block vertically centered in the left fifth, thin
 * proportional frame, clean 18px bold chapter list, and colophon footer.
 */
export function ChapterIndex({
  activeChapterId,
  theme,
  visible,
}: ChapterIndexProps) {
  const isLight = theme === "light";
  const linkPointer = visible ? "pointer-events-auto" : "pointer-events-none";

  return (
    <aside
      aria-label="Chapter index"
      aria-hidden={visible ? undefined : true}
      data-toc-motion
      className="pointer-events-none fixed top-0 bottom-0 left-0 z-[var(--z-toc)] hidden w-1/5 max-w-[var(--rail-width)] flex-col lg:flex"
    >
      <div className="flex min-h-0 flex-1 items-center justify-center px-1.5 pt-[calc(var(--header-height-lg)+0.5rem)] pb-4">
        <nav
          aria-label="Chapters"
          className={`toc-motion-panel relative flex aspect-[340/464] max-h-[calc(100svh-180px)] min-h-[min(464px,calc(100svh-220px))] w-full max-w-[340px] flex-col justify-between overflow-y-auto rounded-[2px] border p-5 transition-[opacity,translate,visibility] duration-[var(--duration-slow)] ease-out will-change-transform [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            visible
              ? "visible translate-y-0 opacity-100"
              : "invisible translate-y-4 opacity-0"
          } ${
            isLight
              ? "border-olive/20 bg-paper text-olive"
              : "border-paper/20 bg-night text-paper"
          }`}
        >
          {/* Thin davinci-style corner ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t border-l border-current/50"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-3.5 w-3.5 border-t border-r border-current/50"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-current/50"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-3.5 w-3.5 border-r border-b border-current/50"
          />

          <div className="toc-motion-heading">
            <a
              href="#top"
              tabIndex={visible ? 0 : -1}
              className={`block w-full max-w-[200px] transition-colors duration-[var(--duration-base)] xl:w-[55%] xl:max-w-none ${linkPointer} ${
                isLight ? "text-olive" : "text-paper"
              }`}
            >
              <span className="edition-display block text-[22px] leading-[0.95] tracking-[-0.03em]">
                The Ren
                <span className="edition-script mx-[1px] inline-block text-[1.18em] font-normal">
                  ai
                </span>
                ssance Edition
              </span>
            </a>

            <p
              className={`mt-2.5 max-w-[300px] text-[17px] leading-[1.05] tracking-[-0.03em] ${
                isLight ? "text-olive-rule" : "text-paper/72"
              }`}
            >
              A new world of commerce. 150+ product updates.
            </p>
          </div>

          <ul className="toc-motion-list mt-5 w-full border-l border-current/15 pl-3">
            {CHAPTERS.map((ch) => {
              const isActive = activeChapterId === ch.id;

              return (
                <li key={ch.id} className={linkPointer}>
                  <a
                    href={`#${ch.id}`}
                    aria-current={isActive ? "true" : undefined}
                    tabIndex={visible ? 0 : -1}
                    className={`relative flex items-end justify-between py-0.5 text-[18px] leading-[0.95] font-bold tracking-[-0.02em] transition-[color,translate] duration-[var(--duration-base)] ease-out hover:translate-x-0.5 ${linkPointer} ${
                      isLight
                        ? isActive
                          ? "text-olive"
                          : "text-moss hover:text-olive"
                        : isActive
                          ? "text-paper"
                          : "text-paper/65 hover:text-paper"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1/2 -left-[12.5px] h-[17px] w-[3px] -translate-y-1/2 bg-current transition-[opacity,scale] duration-[var(--duration-slow)] ease-out ${
                        isActive && visible
                          ? "scale-y-100 opacity-100"
                          : "scale-y-0 opacity-0"
                      }`}
                    />
                    <span className="shrink-0">{ch.title}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div
        className={`toc-motion-footer relative z-[var(--z-content)] shrink-0 px-5 pt-2 pb-6 text-[10px] leading-[1.35] transition-[opacity,translate,visibility] duration-[var(--duration-slow)] ease-out ${
          visible
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-3 opacity-0"
        } ${isLight ? "text-moss" : "text-paper/70"}`}
      >
        <p>© Shopify Inc</p>
        <p className="mt-1">
          <a
            href="https://www.shopify.com/legal/terms"
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={visible ? 0 : -1}
            className={`${linkPointer} underline-offset-2 hover:underline`}
          >
            Terms of Service
          </a>
        </p>
        <p className="mt-[5px]">
          <a
            href="https://www.shopify.com/legal/privacy"
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={visible ? 0 : -1}
            className={`${linkPointer} underline-offset-2 hover:underline`}
          >
            Privacy Policy
          </a>
        </p>
      </div>
    </aside>
  );
}
