import React from "react";
import { ArrowUpRight } from "lucide-react";
import { CHAPTERS, OTHER_EDITIONS } from "@/data/editions-winter2026";
import { LineGridOverlay } from "./LineGridOverlay";

export function EditionsFooter() {
  return (
    <footer
      data-surface="dark"
      className="relative overflow-hidden bg-night-panel px-5 pt-20 pb-14 text-paper sm:px-8 sm:pt-28 lg:pl-[max(256px,20%)] lg:pr-12"
    >
      <LineGridOverlay
        tone="light"
        className="pointer-events-none absolute inset-0 opacity-18"
      />

      <div className="relative z-[var(--z-content)] mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 gap-12 border-b border-paper/12 pb-16 md:grid-cols-12">
          {/* Edition colophon */}
          <div className="md:col-span-5">
            <p className="edition-label mb-3 text-sage">
              Shopify Editions · Winter ’26
            </p>
            <h2 className="edition-display text-[36px] leading-[0.92] tracking-[-0.035em] sm:text-[48px]">
              The Ren
              <span className="edition-script mx-0.5 inline-block text-[1.2em] font-normal text-pink">
                ai
              </span>
              ssance
              <span className="edition-serif mt-1 block text-[30px] font-normal tracking-[-0.02em] text-paper/88 sm:text-[38px]">
                Edition
              </span>
            </h2>
            <p className="mt-5 max-w-sm text-[13px] leading-[1.6] text-mist">
              A new world of commerce. Explore 150+ updates spanning AI,
              agentic storefronts, retail hardware, checkout, and developer
              tools.
            </p>
          </div>

          {/* Chapter directory */}
          <div className="md:col-span-4">
            <p className="edition-label mb-4 text-sage">Chapters</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-[13px]">
              {CHAPTERS.map((ch) => (
                <li key={ch.id}>
                  <a
                    href={`#${ch.id}`}
                    className="flex items-baseline justify-between gap-2 text-paper-soft transition-colors hover:text-paper"
                  >
                    <span>{ch.title}</span>
                    <span className="edition-serif text-[11px] text-sage">
                      {ch.roman}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Other Editions */}
          <div className="md:col-span-3">
            <p className="edition-label mb-4 text-sage">Editions</p>
            <ul className="space-y-2.5 text-[13px]">
              {OTHER_EDITIONS.map((ed) => (
                <li key={ed.name}>
                  <a
                    href={ed.href}
                    target={ed.current ? undefined : "_blank"}
                    rel={ed.current ? undefined : "noopener noreferrer"}
                    className="inline-flex items-center gap-1 text-paper-soft transition-colors hover:text-paper"
                  >
                    <span>
                      {ed.name}: {ed.subtitle}
                    </span>
                    {!ed.current && (
                      <ArrowUpRight className="h-3 w-3 text-sage" />
                    )}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="https://www.shopify.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-paper underline underline-offset-4 hover:opacity-80"
                >
                  <span>Shopify.com</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-[12px] text-sage sm:flex-row sm:items-center">
          <p>© Shopify Inc</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a
              href="https://www.shopify.com/legal/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-paper"
            >
              Terms of Service
            </a>
            <a
              href="https://www.shopify.com/legal/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-paper"
            >
              Privacy Policy
            </a>
            <a
              href="https://www.shopify.com/editions/winter2026"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-paper"
            >
              Original Edition
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
