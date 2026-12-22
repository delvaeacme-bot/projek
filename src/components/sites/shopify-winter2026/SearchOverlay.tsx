"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { ALL_UPDATES, CHAPTERS } from "@/data/editions-winter2026";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const [selectedChapter, setSelectedChapter] = useState<string>("all");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(id);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_UPDATES.filter((item) => {
      if (selectedChapter !== "all" && item.chapterId !== selectedChapter) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.chapterTitle.toLowerCase().includes(q) ||
        (item.badge?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [query, selectedChapter]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[var(--z-modal)] flex items-start justify-center bg-night-charcoal/70 px-4 pt-16 pb-8 backdrop-blur-sm sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search Winter '26 updates"
      onClick={onClose}
    >
      <div
        className="flex max-h-[82vh] w-full max-w-3xl flex-col overflow-hidden rounded-[4px] border border-olive-rule/35 bg-paper text-olive shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-pale-rule px-5 py-4">
          <Search className="h-4 w-4 shrink-0 text-olive-rule" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Winter ’26 updates, chapters, or features…"
            className="w-full min-w-0 flex-1 bg-transparent text-[15px] text-olive placeholder:text-moss focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="edition-label shrink-0 rounded-[2px] bg-stone px-2 py-1 text-olive transition-colors duration-[var(--duration-fast)] hover:bg-paper-soft"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="shrink-0 p-1 text-olive-rule transition-colors hover:text-olive"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Chapter Filter Strip */}
        <div className="flex gap-1.5 overflow-x-auto overscroll-x-contain border-b border-pale-rule px-5 py-3">
          <button
            type="button"
            onClick={() => setSelectedChapter("all")}
            className={`shrink-0 rounded-[2px] px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.06em] transition-colors ${
              selectedChapter === "all"
                ? "bg-olive text-paper"
                : "border border-stone text-olive-rule hover:border-olive hover:text-olive"
            }`}
          >
            All ({ALL_UPDATES.length})
          </button>
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setSelectedChapter(ch.id)}
              className={`shrink-0 rounded-[2px] px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.06em] transition-colors ${
                selectedChapter === ch.id
                  ? "bg-olive text-paper"
                  : "border border-stone text-olive-rule hover:border-olive hover:text-olive"
              }`}
            >
              {ch.roman} · {ch.title}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="overflow-y-auto px-5 py-2">
          {results.length === 0 ? (
            <div className="py-16 text-center">
              <p className="edition-serif text-[26px] text-olive">
                No results found
              </p>
              <p className="mt-2 text-[13px] text-moss">
                Check the spelling or browse another chapter of the edition.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-pale-rule">
              {results.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.chapterId}`}
                    onClick={onClose}
                    className="group flex items-start justify-between gap-4 py-4 transition-colors hover:bg-paper-secondary/55 sm:px-2"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className="edition-serif text-[13px] text-olive-rule">
                          {item.chapterRoman}
                        </span>
                        <span className="edition-label text-moss">
                          {item.chapterTitle}
                        </span>
                        {item.badge && (
                          <span className="rounded-[2px] border border-stone px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-olive-rule">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-[15px] font-semibold tracking-[-0.015em] text-olive group-hover:underline">
                        {item.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-olive-rule">
                        {item.description}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-sage transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-olive" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
