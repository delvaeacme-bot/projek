"use client";

import React, { useEffect, useState } from "react";
import { CHAPTERS } from "@/data/editions-winter2026";
import { useEditionsScrollMotion } from "@/hooks/useEditionsScrollMotion";
import { EditionsNavbar } from "./EditionsNavbar";
import { HeroSection } from "./HeroSection";
import { ChapterIndex } from "./ChapterIndex";
import { ChapterSection } from "./ChapterSection";
import { EditionsFooter } from "./EditionsFooter";
import { SearchOverlay } from "./SearchOverlay";

export function EditionsExperience() {
  const { activeChapterId, navTheme, indexTheme, scrolledPastHero } =
    useEditionsScrollMotion();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-night">
      <EditionsNavbar
        theme={navTheme}
        scrolled={scrolledPastHero}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <ChapterIndex
        activeChapterId={activeChapterId}
        theme={indexTheme}
        visible={scrolledPastHero}
      />

      <main id="main-content">
        <HeroSection />
        {CHAPTERS.map((chapter) => (
          <ChapterSection key={chapter.id} chapter={chapter} />
        ))}
      </main>

      <EditionsFooter />

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
