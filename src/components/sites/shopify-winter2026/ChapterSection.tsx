"use client";

import React, { useState } from "react";
import { ArrowUpRight, KeyRound, Minus, Plus, X } from "lucide-react";
import { ChapterUpdate, EditionChapter } from "@/data/editions-winter2026";
import { CHAPTER_STAGES } from "@/data/chapterLayers";
import { LineGridOverlay } from "./LineGridOverlay";
import { SidekickInteractiveWorkbench } from "./SidekickInteractiveWorkbench";

interface ChapterSectionProps {
  chapter: EditionChapter;
}

const ROMAN_QTY = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
const CHAPTER_ROMANS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

/** Hand-torn paper silhouettes, cycled deterministically so consecutive chapters never share an edge. */
const TORN_PAPER_VARIANTS = [
  {
    path: "M0 38 C 72 22, 134 52, 224 34 C 316 16, 404 44, 512 28 C 618 12, 706 40, 818 22 C 920 6, 1022 38, 1138 24 C 1246 11, 1348 36, 1440 18 L1440 72 L0 72 Z",
    heightClass: "h-[42px] sm:h-[64px]",
  },
  {
    path: "M0 44 C 68 26, 140 48, 232 30 C 330 14, 410 40, 520 34 C 628 28, 720 12, 830 26 C 940 42, 1030 18, 1130 30 C 1230 44, 1340 20, 1440 32 L1440 72 L0 72 Z",
    heightClass: "h-[46px] sm:h-[66px]",
  },
  {
    path: "M0 28 C 80 38, 150 18, 250 32 C 350 46, 430 22, 540 28 C 650 34, 740 14, 850 24 C 960 34, 1040 44, 1150 30 C 1260 16, 1350 36, 1440 26 L1440 72 L0 72 Z",
    heightClass: "h-[40px] sm:h-[60px]",
  },
  {
    path: "M0 46 C 60 34, 120 40, 200 26 C 290 10, 370 46, 480 32 C 590 18, 680 30, 790 40 C 900 50, 980 20, 1090 26 C 1200 32, 1320 44, 1440 22 L1440 72 L0 72 Z",
    heightClass: "h-[48px] sm:h-[70px]",
  },
] as const;

/** Soft organic torn-paper transition edge matching Winter '26 chapters. */
function TornPaperEdge({ fill, variant }: { fill: string; variant: number }) {
  const { path, heightClass } =
    TORN_PAPER_VARIANTS[variant % TORN_PAPER_VARIANTS.length];

  return (
    <div
      aria-hidden="true"
      className="paper-deckle-shadow pointer-events-none relative z-[var(--z-hotspot)] -mt-6 w-full overflow-hidden leading-none sm:-mt-8"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block w-full ${heightClass}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d={path} fill={fill} />
      </svg>
    </div>
  );
}

function UpdateCard({
  item,
  surface,
  motionAlt = false,
}: {
  item: ChapterUpdate;
  surface: EditionChapter["surface"];
  motionAlt?: boolean;
}) {
  const isDark = surface === "dark";
  const isSketch = surface === "sketch";
  const isWide = item.layout === "wide";

  const descClass = isDark ? "text-paper-dim" : "text-olive-rule";
  const badgeClass = isDark
    ? "bg-paper/12 text-paper"
    : "bg-paper-secondary text-olive";
  const ctaClass = isDark
    ? "border-paper/35 bg-paper text-olive hover:bg-white"
    : isSketch
      ? "border-sand-rule bg-paper-warm text-olive hover:bg-white"
      : "border-stone bg-paper text-olive hover:bg-paper-secondary";

  const media = item.image ? (
    <div
      className={`relative w-full min-w-0 overflow-hidden ${
        isWide ? "edition-wide-media" : ""
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.image}
        alt={item.imageAlt ?? item.title}
        loading="lazy"
        decoding="async"
        data-scroll-motion
        className={`scroll-motion-cutout block h-auto w-full object-contain ${
          motionAlt ? "scroll-motion-cutout-alt" : ""
        } ${isWide ? "max-h-[460px] min-[940px]:max-h-[520px]" : "max-h-[420px]"}`}
      />
    </div>
  ) : null;

  const body = (
    <div className={`min-w-0 ${isWide ? "edition-wide-text" : "pt-2.5"}`}>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        {item.badge && (
          <span
            className={`rounded-[2px] px-1.5 py-0.5 text-[10px] font-medium tracking-[0.09em] uppercase ${badgeClass}`}
          >
            {item.badge}
          </span>
        )}
      </div>

      <h4
        className={`edition-serif break-words leading-[1.02] tracking-[-0.025em] ${
          isWide
            ? "text-[28px] sm:text-[36px] min-[940px]:text-[42px]"
            : "text-[26px] sm:text-[31px]"
        }`}
      >
        {item.title}
      </h4>

      <p
        className={`mt-2.5 max-w-[54ch] text-[14px] leading-[1.58] break-words sm:text-[15px] ${descClass}`}
      >
        {item.description}
      </p>

      {item.ctaLabel && (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-4 inline-flex min-h-[28px] items-center gap-[5px] rounded-[3px] border py-[3px] pr-[3px] pl-[7px] text-[12px] leading-none font-semibold transition-colors duration-[var(--duration-fast)] ${ctaClass}`}
        >
          <span>{item.ctaLabel}</span>
          <span className="inline-flex h-[20px] w-[20px] items-center justify-center rounded-[2px] border border-current/25">
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </a>
      )}
    </div>
  );

  if (item.layout === "list") {
    return (
      <div data-scroll-motion className="min-w-0">
        <a
          href={item.href || undefined}
          target={item.href ? "_blank" : undefined}
          rel="noopener noreferrer"
          className={`scroll-motion-list-item group flex flex-col gap-2.5 lg:flex-row lg:items-start lg:gap-4 ${
            item.href ? "cursor-pointer" : "cursor-default"
          }`}
        >
          <h5
            className={`min-w-0 shrink-0 text-[15px] font-semibold tracking-[-0.015em] break-words lg:w-2/5 ${
              isDark ? "text-paper" : "text-olive"
            }`}
          >
            <span className="underline-offset-2 group-hover:underline">
              {item.title}
            </span>
          </h5>
          <p
            className={`min-w-0 text-[13px] leading-[1.55] break-words lg:w-3/5 ${
              isDark ? "text-fog" : "text-olive-rule"
            }`}
          >
            {item.description}
          </p>
        </a>
      </div>
    );
  }

  return (
    <article
      data-scroll-motion
      className={`scroll-motion-card ${
        motionAlt ? "scroll-motion-card-alt" : ""
      } ${isWide ? "scroll-motion-card-wide" : ""} group min-w-0 ${
        isWide
          ? "col-span-full grid grid-cols-1 items-center gap-5 min-[940px]:mb-10 min-[940px]:grid-cols-12 min-[940px]:gap-x-4"
          : "flex flex-col"
      }`}
    >
      {isWide ? (
        <>
          {body}
          {media}
        </>
      ) : (
        <>
          {media}
          {body}
        </>
      )}
    </article>
  );
}

export function ChapterSection({ chapter }: ChapterSectionProps) {
  const [beanieOpen, setBeanieOpen] = useState(false);
  const [beanieQty, setBeanieQty] = useState(1);
  const [keyOpen, setKeyOpen] = useState(false);

  const isSketch = chapter.surface === "sketch";
  const isDark = chapter.surface === "dark";
  const paperFill = isSketch ? "#EFEADD" : "#F7F7EE";
  const paperEdgeVariant =
    Math.max(0, CHAPTER_ROMANS.indexOf(chapter.roman)) %
    TORN_PAPER_VARIANTS.length;
  const motionAlt = paperEdgeVariant % 2 === 1;
  const stage = CHAPTER_STAGES[chapter.id];

  const anchorClass =
    chapter.titleAnchor === "bottom"
      ? "justify-end pt-24 pb-28 sm:pb-36"
      : chapter.titleAnchor === "center"
        ? "justify-center py-28"
        : "justify-start pt-[calc(var(--header-height)+1.5rem)] sm:pt-28";

  const openerTextClass = isSketch ? "text-olive" : "text-paper";
  const openerMutedClass = isSketch
    ? "text-olive/75"
    : "text-paper/82";

  /** Updates flattened with in-content group heading rows, in live DOM order. */
  const renderChapterUpdates = (surface: EditionChapter["surface"]) => {
    const nodes: React.ReactNode[] = [];
    let lastGroup: string | undefined;
    (chapter.updates).forEach((item, idx) => {
      if (item.group && item.group !== lastGroup) {
        nodes.push(
          <div
            key={`group-${item.group}`}
            data-scroll-motion
            className={`edition-serif col-span-full border-b pb-3 pt-8 text-[24px] leading-tight tracking-[-0.02em] sm:text-[30px] ${
              surface === "dark"
                ? "border-paper/15 text-paper"
                : "border-stone text-olive"
            }`}
          >
            {item.group}
          </div>,
        );
        lastGroup = item.group;
      }
      nodes.push(
        <UpdateCard
          key={item.id}
          item={item}
          surface={surface}
          motionAlt={idx % 2 === 1}
        />,
      );
    });
    return nodes;
  };

  return (
    <section
      id={chapter.id}
      data-chapter={chapter.id}
      className={`relative w-full overflow-x-clip ${
        isDark ? "bg-fresco" : isSketch ? "bg-paper-sketch" : "bg-paper"
      }`}
    >
      {/* 1. Full-bleed Renaissance chapter painting opener */}
      <div
        data-surface={isSketch ? "light" : "dark"}
        data-chapter-zone={chapter.id}
        className={`relative isolate flex min-h-[84svh] w-full flex-col overflow-hidden sm:min-h-[92svh] ${anchorClass}`}
      >
        <div
          data-scroll-motion
          className={`scroll-motion-artwork ${
            motionAlt ? "scroll-motion-artwork-alt" : ""
          } pointer-events-none absolute inset-0 z-[var(--z-art)] block h-full w-full`}
        >
          {/* Mobile: the single composed painting (no cutouts needed). */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={chapter.mobileImage}
            alt={chapter.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover object-[50%_35%] md:hidden"
          />

          {/* Desktop: clean background plate + real subject/prop cutouts that
              slide at different depths. Base is re-plated behind every cutout,
              so a moving layer never leaves a ghost of itself. */}
          {stage ? (
            <div
              className="chapter-stage absolute inset-0 hidden md:block"
              style={{ "--stage-aspect": stage.aspect } as React.CSSProperties}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={stage.base}
                alt={chapter.imageAlt}
                loading="lazy"
                decoding="async"
                className="chapter-stage-media chapter-stage-base"
              />
              {stage.layers.map((layer) => (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  key={layer.id}
                  src={layer.src}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="chapter-stage-media chapter-stage-layer"
                  style={
                    {
                      "--layer-dx": `${layer.dx}px`,
                      "--layer-dy": `${layer.dy}px`,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          ) : (
            <picture className="hidden h-full w-full md:block">
              <img
                src={chapter.desktopImage}
                alt={chapter.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </picture>
          )}
        </div>

        {/* Legibility scrim tuned per painting */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[var(--z-scrim)] ${chapter.scrimClass}`}
        />

        {/* Delicate construction lines on Developer sketchbook & hero-grade polish */}
        <div
          data-scroll-motion
          className={`scroll-motion-grid ${
            motionAlt ? "scroll-motion-grid-alt" : ""
          } pointer-events-none absolute inset-0 z-[var(--z-grid)]`}
        >
          <LineGridOverlay
            tone={isSketch ? "dark" : "light"}
            className={`absolute inset-0 ${isSketch ? "opacity-55" : "opacity-25"}`}
          />
        </div>

        {/* Checkout chapter pink beanie Easter egg hotspot */}
        {chapter.interactive === "beanie" && (
          <button
            type="button"
            onClick={() => setBeanieOpen(true)}
            aria-label="Inspect Renaissance Person Beanie"
            className="group absolute top-[18%] left-[56%] z-[var(--z-hotspot)] inline-flex items-center gap-2 rounded-full border border-paper/70 bg-night-veil/55 px-3 py-1.5 text-[11px] font-medium tracking-[0.06em] text-paper uppercase backdrop-blur-sm transition-all duration-[var(--duration-fast)] hover:scale-105 hover:border-pink hover:bg-magenta"
          >
            <span className="h-2 w-2 rounded-full bg-pink" />
            <span className="hidden sm:inline">Shop beanie · $14.52</span>
            <span className="sm:hidden">$14.52</span>
          </button>
        )}

        {/* Shipping chapter golden key Easter egg hotspot */}
        {chapter.interactive === "key" && (
          <button
            type="button"
            onClick={() => setKeyOpen(true)}
            aria-label="Inspect the golden key"
            className="animate-key-float absolute top-[20%] right-[12%] z-[var(--z-hotspot)] inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/70 bg-night-ember/60 text-gold backdrop-blur-sm transition-colors duration-[var(--duration-fast)] hover:bg-gold hover:text-olive"
          >
            <KeyRound className="h-4 w-4" />
          </button>
        )}

        {/* Chapter heading & serif summary laid over the painting.
            Isolated above art/scrim so the floated drop-cap is never covered. */}
        <div
          data-scroll-motion
          className={`scroll-motion-reveal relative isolate z-[var(--z-content)] mx-auto w-full max-w-[1680px] px-5 sm:px-8 lg:pl-[max(256px,20%)] lg:pr-12 ${openerTextClass}`}
        >
          <p className={`edition-label mb-3 ${openerMutedClass}`}>
            Chapter {chapter.roman}
          </p>
          <div
            aria-hidden="true"
            className="scroll-motion-rule mb-4 h-px w-16 bg-current opacity-40 sm:mb-5"
          />

          <h2 className="scroll-motion-headline edition-display hyphens-auto text-[clamp(2.5rem,11.5vw,11.2rem)] leading-[0.87] tracking-[-0.04em] break-words">
            {chapter.title}
          </h2>

          {/* Calligraphic floated drop-cap + HWCigars serif summary */}
          <p className="scroll-motion-copy edition-serif relative mt-5 max-w-[740px] break-words text-[clamp(1.35rem,2.9vw,2.75rem)] leading-[1.08] tracking-[-0.025em] sm:mt-6">
            <span className="edition-dropcap">{chapter.dropCap}</span>
            {chapter.summaryRest}
          </p>
        </div>

        {/* For dark fresco chapters (Agentic, Marketing), float cards right over the darkened painting bottom */}
        {isDark && (
          <div className="relative z-[var(--z-content)] mx-auto mt-14 w-full max-w-[1680px] px-5 pb-16 sm:mt-20 sm:px-8 sm:pb-24 lg:pl-[max(256px,20%)] lg:pr-12">
            {chapter.groupLabel && (
              <p className="edition-label mb-6 text-ink-soft">
                {chapter.groupLabel}
              </p>
            )}

            <div className="grid grid-cols-1 gap-5 gap-y-8 md:grid-cols-2 min-[940px]:gap-y-10">
              {renderChapterUpdates("dark")}
            </div>
          </div>
        )}
      </div>

      {/* 2. Torn paper edge + Warm Gallery Paper / Sketchbook content band */}
      {!isDark && (
        <>
          <TornPaperEdge fill={paperFill} variant={paperEdgeVariant} />

          <div
            data-surface="light"
            data-chapter-zone={chapter.id}
            className={`relative overflow-x-clip px-5 pt-10 pb-24 text-olive sm:px-8 sm:pt-16 sm:pb-32 lg:pl-[max(256px,20%)] lg:pr-12 ${
              isSketch ? "bg-paper-sketch" : "bg-paper"
            }`}
          >
            {isSketch && (
              <LineGridOverlay
                tone="dark"
                className="pointer-events-none absolute inset-0 opacity-35"
              />
            )}

            <div className="relative z-[var(--z-content)] mx-auto max-w-[1280px]">
              {/* Section subheading rule */}
              <div
                data-scroll-motion
                className="scroll-motion-reveal-soft mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-stone pb-5 sm:mb-12"
              >
                <div>
                  <p className="edition-label mb-2 text-moss">
                    {chapter.roman} · {chapter.title}
                  </p>
                  {chapter.groupLabel && (
                    <h3 className="edition-serif text-[34px] leading-[1] tracking-[-0.03em] text-olive sm:text-[46px]">
                      {chapter.groupLabel}
                    </h3>
                  )}
                </div>
                <span className="edition-label font-mono text-moss">
                  {chapter.updates.length} highlights
                </span>
              </div>

              {/* Ordered updates: group headings, wide rows, cards & list rows */}
              <div className="grid grid-cols-1 gap-6 gap-y-8 md:grid-cols-2 min-[940px]:gap-y-10">
                {renderChapterUpdates(chapter.surface)}
              </div>

              {/* Sidekick Interactive Workbench embedded seamlessly inside Chapter I */}
              {chapter.interactive === "sidekick" && (
                <div
                  data-scroll-motion
                  className="scroll-motion-reveal-soft scroll-motion-workbench"
                >
                  <SidekickInteractiveWorkbench />
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Checkout Easter Egg Drawer: Renaissance Person Beanie ($14.52) */}
      {beanieOpen && (
        <div
          className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-night-veil/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Renaissance Person Beanie"
          onClick={() => setBeanieOpen(false)}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-[4px] border border-olive-rule/35 bg-paper p-6 text-olive shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="edition-label text-moss">
                  Hidden Edition Drop · 1452
                </p>
                <h4 className="edition-serif mt-1 text-[34px] leading-[0.98] tracking-[-0.03em]">
                  Renaissance Person{" "}
                  <span className="edition-script text-[1.2em] text-magenta">
                    Beanie
                  </span>
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setBeanieOpen(false)}
                aria-label="Close beanie panel"
                className="p-1 text-olive-rule hover:text-olive"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-5 aspect-[16/10] overflow-hidden rounded-[4px] border border-pale-rule bg-paper-secondary">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/sites/shopify-winter2026/chapters/checkout-desktop.jpg"
                alt="Hot-pink Renaissance Person beanie worn in the Checkout chapter fresco"
                className="h-full w-full object-cover object-[58%_18%]"
              />
            </div>

            <p className="text-[13px] leading-[1.55] text-olive-rule">
              Priced at $14.52 in homage to Leonardo da Vinci’s birth year,
              1452. Woven rib knit in Renaissance magenta. Standard size.
            </p>

            <div className="mt-6 flex items-center justify-between border-y border-pale-rule py-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setBeanieQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-stone hover:border-olive"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="edition-serif w-6 text-center text-[20px]">
                  {ROMAN_QTY[beanieQty - 1]}
                </span>
                <button
                  type="button"
                  onClick={() => setBeanieQty((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-stone hover:border-olive"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <span className="font-mono text-[15px] font-semibold">
                ${(14.52 * beanieQty).toFixed(2)} USD
              </span>
            </div>

            <a
              href="https://www.shopify.com/editions/winter2026#checkout"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex w-full items-center justify-center rounded-full bg-olive px-5 py-3 text-[13px] font-semibold text-paper transition-colors hover:bg-ink-dark"
            >
              Visit Checkout on Shopify Editions
            </a>
          </div>
        </div>
      )}

      {/* Shipping Easter Egg Modal: Golden Key */}
      {keyOpen && (
        <div
          className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-night-veil/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Shipping golden key detail"
          onClick={() => setKeyOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-[4px] border border-gold/40 bg-night-ember p-5 text-paper shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="edition-label text-gold">
                Hidden Detail · Cheetah Fleet Key
              </span>
              <button
                type="button"
                onClick={() => setKeyOpen(false)}
                aria-label="Close key detail"
                className="p-1 text-mist hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="aspect-[16/10] overflow-hidden rounded-[4px] border border-paper/15">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/sites/shopify-winter2026/chapters/shipping-desktop.jpg"
                alt="Close-up view of the Cheetah Fleet parcel harness"
                className="h-full w-full scale-110 object-cover object-center"
              />
            </div>
            <p className="mt-4 text-[13px] leading-[1.55] text-fog">
              A hidden key discovered in the sky of Chapter XI — revealing the
              harness buckle securing the Cheetah Fleet parcel.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
