"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Search, X, ArrowUpRight } from "lucide-react";
import { CHAPTERS, OTHER_EDITIONS } from "@/data/editions-winter2026";
import { LineGridOverlay } from "./LineGridOverlay";

interface EditionsNavbarProps {
  theme: "dark" | "light";
  scrolled: boolean;
  onOpenSearch: () => void;
}

export function EditionsNavbar({
  theme,
  scrolled,
  onOpenSearch,
}: EditionsNavbarProps) {
  const [editionsOpen, setEditionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setEditionsOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  const isLightSurface = theme === "light" && !mobileMenuOpen;

  return (
    <>
      {/* Solid, opaque header: underlying page text never bleeds through the
          fixed navigation while scrolling. */}
      <header
        className={`fixed top-0 right-0 left-0 z-[var(--z-nav)] border-b transition-[background-color,border-color,color,box-shadow] duration-[var(--duration-base)] ease-out ${
          isLightSurface
            ? "border-pale-rule bg-paper text-olive"
            : "border-paper/10 bg-night text-paper"
        } ${
          scrolled
            ? "shadow-[0_14px_30px_-24px_rgba(10,10,8,0.55)]"
            : "shadow-none"
        }`}
      >
        <nav className="relative mx-auto flex h-[var(--header-height)] max-w-[1680px] items-center justify-between gap-2 px-2.5 py-2.5 min-[375px]:px-5 lg:h-[var(--header-height-lg)] lg:gap-4 lg:px-3 lg:py-2">
          <div className="flex min-w-0 flex-1 items-center lg:flex-none">
            {/* Brand link with a neutral editorial monogram (not the source brand mark) */}
            <a
              href="#top"
              className="flex min-w-0 items-center gap-2 py-[5px] text-[14px] leading-none font-medium tracking-[-0.01em] transition-opacity duration-[var(--duration-fast)] hover:opacity-80"
            >
              <svg
                className="h-[19px] w-[19px] shrink-0"
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                fill="none"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <rect
                  x="1.25"
                  y="1.25"
                  width="17.5"
                  height="17.5"
                  stroke="currentColor"
                  strokeWidth="1.15"
                />
                <path
                  d="M5.1 14.8 10 5.2l4.9 9.6M7.35 11.45h5.3"
                  stroke="currentColor"
                  strokeWidth="1.15"
                  strokeLinecap="square"
                />
              </svg>
              <span className="flex min-w-0 flex-col gap-1 leading-none lg:flex-row lg:gap-2">
                <span className="truncate">Shopify Editions</span>
                <span className="truncate opacity-60">Winter ’26</span>
              </span>
            </a>

            {/* Desktop Editions Dropdown + Search */}
            <div className="ml-10 hidden items-center gap-6 lg:flex">
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setEditionsOpen((v) => !v)}
                  aria-expanded={editionsOpen}
                  className="inline-flex items-center gap-1 text-[14px] leading-none font-medium tracking-[-0.01em] transition-opacity hover:opacity-75"
                >
                  <span>Editions</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-[var(--duration-menu)] ${
                      editionsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {editionsOpen && (
                  <div className="absolute left-0 top-full mt-3 w-[224px] overflow-hidden rounded-[4px] border border-pale-rule bg-paper text-olive shadow-xl">
                    <ul>
                      {OTHER_EDITIONS.map((ed) => (
                        <li
                          key={ed.name}
                          className="border-b border-pale-rule last:border-b-0"
                        >
                          {ed.current ? (
                            <div className="flex items-center justify-between bg-paper-secondary px-4 py-2.5">
                              <div>
                                <p className="text-[13px] font-semibold">
                                  {ed.name}
                                </p>
                                <p className="text-[11px] text-olive-rule">
                                  {ed.subtitle}
                                </p>
                              </div>
                              <span className="h-1.5 w-1.5 rounded-full bg-magenta" />
                            </div>
                          ) : (
                            <a
                              href={ed.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setEditionsOpen(false)}
                              className="flex items-center justify-between px-4 py-2.5 transition-colors hover:bg-paper-secondary"
                            >
                              <div>
                                <p className="text-[13px] font-medium">
                                  {ed.name}
                                </p>
                                <p className="text-[11px] text-moss">
                                  {ed.subtitle}
                                </p>
                              </div>
                              <ArrowUpRight className="h-3.5 w-3.5 text-sage" />
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="https://www.shopify.com/editions"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 border-t border-stone px-4 py-2.5 text-[12px] font-medium text-olive transition-colors hover:bg-paper-secondary"
                    >
                      <span>View all Editions</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex items-center gap-1.5 text-[14px] leading-none font-medium tracking-[-0.01em] transition-opacity hover:opacity-75"
              >
                <span>Search</span>
                <Search className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-2.5 min-[375px]:gap-5">
            <a
              href="https://www.shopify.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-[14px] leading-none font-medium tracking-[-0.01em] transition-opacity hover:opacity-75 lg:inline-block"
            >
              Shopify.com
            </a>

            <a
              href="https://admin.shopify.com/signup?locale=en&language=en&signup_page=https%3A%2F%2Fwww.shopify.com%2Feditions%2Fwinter2026&itcat=editions"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex h-[34px] shrink-0 items-center justify-center rounded-full px-3 text-[13px] leading-none font-medium tracking-[-0.01em] whitespace-nowrap transition-colors min-[375px]:px-[14px] min-[375px]:text-[14px] ${
                isLightSurface
                  ? "bg-olive text-paper hover:bg-ink-dark"
                  : "bg-paper text-ink-dark hover:bg-white"
              }`}
            >
              Start for free
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen dark Table of Contents matching Winter '26 mobile drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[var(--z-toc)] overflow-x-clip overflow-y-auto bg-night-panel pt-[var(--header-height)] pb-12 text-paper lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Chapter navigation"
        >
          <LineGridOverlay
            tone="light"
            className="pointer-events-none fixed inset-0 opacity-30"
          />

          <div className="relative z-[var(--z-content)] mx-auto flex min-h-full max-w-[369px] flex-col justify-between px-5">
            <div>
              <p className="edition-label mb-5 text-sage">
                The Renaissance Edition · Contents
              </p>
              <ul className="border-b border-paper/12">
                {CHAPTERS.map((chapter) => (
                  <li
                    key={chapter.id}
                    className="border-t border-paper/12"
                  >
                    <a
                      href={`#${chapter.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-baseline justify-between gap-4 py-5 transition-opacity hover:opacity-75"
                    >
                      <span className="edition-display min-w-0 truncate text-[24px] tracking-[-0.025em]">
                        {chapter.title}
                      </span>
                      <span className="edition-serif text-[18px] text-sage">
                        {chapter.roman}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 space-y-5 border-t border-paper/12 pt-6">
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-mist">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSearch();
                  }}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-paper"
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>Search</span>
                </button>
                <a
                  href="https://www.shopify.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-paper"
                >
                  Shopify.com
                </a>
                <a
                  href="https://www.shopify.com/editions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-paper"
                >
                  All Editions
                </a>
                <a
                  href="https://www.shopify.com/legal/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-paper"
                >
                  Terms
                </a>
                <a
                  href="https://www.shopify.com/legal/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-paper"
                >
                  Privacy
                </a>
              </div>
              <p className="text-[12px] text-sage">© Shopify Inc</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
