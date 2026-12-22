"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { SIDEKICK_PROMPTS, SIDEKICK_SKILLS } from "@/data/editions-winter2026";

export function SidekickInteractiveWorkbench() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = SIDEKICK_PROMPTS[activeIdx];

  return (
    <div className="mt-16 border-t border-stone pt-14 sm:mt-20 sm:pt-16">
      {/* Header row */}
      <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
        <div className="max-w-xl">
          <p className="edition-label mb-3 text-olive-rule">
            Interactive Preview · Sidekick Console
          </p>
          <h3 className="edition-serif text-[32px] leading-[1.02] tracking-[-0.03em] text-olive sm:text-[42px]">
            Ask questions, delegate workflows, review actions
          </h3>
        </div>
        <span className="edition-label font-mono text-moss">
          Response latency &lt; 0.5s
        </span>
      </div>

      {/* Editorial split panel — zero stacked box soup */}
      <div className="grid grid-cols-1 overflow-hidden rounded-[4px] border border-stone bg-paper-mist lg:grid-cols-12">
        {/* Left: Hairline prompt index */}
        <div className="border-b border-stone lg:col-span-5 lg:border-r lg:border-b-0">
          {SIDEKICK_PROMPTS.map((item, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={item.command}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveIdx(idx)}
                className={`group flex w-full items-start gap-4 border-b border-stone px-5 py-5 text-left transition-colors duration-[var(--duration-fast)] last:border-b-0 sm:px-7 sm:py-6 ${
                  isSelected
                    ? "bg-paper"
                    : "hover:bg-paper/55"
                }`}
              >
                <span
                  className={`edition-serif mt-0.5 w-6 shrink-0 text-[18px] transition-colors ${
                    isSelected ? "text-magenta" : "text-sage"
                  }`}
                >
                  {item.roman}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[15px] font-semibold tracking-[-0.015em] text-olive">
                      {item.title}
                    </span>
                    <span className="min-w-0 font-mono text-[11px] break-all text-moss">
                      {item.command}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.45] text-olive-rule">
                    “{item.query}”
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Calm editorial Sidekick response canvas */}
        <div className="flex flex-col justify-between bg-paper p-5 sm:p-8 lg:col-span-7">
          <div className="space-y-6">
            {/* Top meta bar */}
            <div className="flex items-center justify-between gap-3 border-b border-pale-rule pb-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="h-2 w-2 shrink-0 rounded-full bg-olive" />
                <span className="truncate font-mono text-[11px] uppercase tracking-[0.12em] text-olive-rule">
                  Sidekick · {active.command}
                </span>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-moss">
                Completed in {active.analysisTime}
              </span>
            </div>

            {/* Merchant prompt */}
            <div className="border-l-2 border-stone pl-4">
              <p className="edition-label mb-1.5 text-sage">Merchant</p>
              <p className="text-[15px] leading-[1.5] text-olive">
                {active.query}
              </p>
            </div>

            {/* Sidekick response */}
            <div className="border-l-2 border-olive pl-4">
              <p className="edition-label mb-2 text-olive">Sidekick</p>
              <p className="text-[15px] leading-[1.6] text-olive/90">
                {active.response}
              </p>
            </div>
          </div>

          {/* Bottom aligned meta action bar */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-pale-rule pt-5">
            <span className="inline-flex items-center gap-2 text-[12px] font-medium text-olive-rule">
              <Check className="h-3.5 w-3.5 text-olive" />
              <span>{active.actionSummary}</span>
            </span>
            <a
              href="https://help.shopify.com/en/manual/shopify-admin/productivity-tools/sidekick"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-olive underline-offset-4 hover:underline"
            >
              <span>Explore Sidekick</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Shortcuts for prompts — reusable /skills horizontal marquee */}
      <div className="mt-14 sm:mt-16">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="edition-label mb-2 text-olive-rule">
              Shortcuts for prompts
            </p>
            <h4 className="edition-serif text-[26px] tracking-[-0.025em] text-olive sm:text-[30px]">
              Turn favorite prompts into reusable Skills
            </h4>
          </div>
          <span className="text-[12px] text-moss">Hover to pause</span>
        </div>

        <div className="marquee-wrap relative overflow-hidden border-y border-pale-rule py-5">
          <div className="animate-edition-marquee flex w-max gap-4 will-change-transform">
            {[...SIDEKICK_SKILLS, ...SIDEKICK_SKILLS].map((skill, idx) => (
              <div
                key={`${skill.command}-${idx}`}
                className="flex w-[260px] shrink-0 flex-col justify-between rounded-[4px] border border-pale-rule bg-paper p-4 sm:w-[290px]"
              >
                <div>
                  <span className="font-mono text-[12px] font-semibold text-olive">
                    {skill.command}
                  </span>
                  <p className="mt-2 text-[13px] leading-[1.45] text-olive-rule">
                    {skill.description}
                  </p>
                </div>
                <span className="mt-4 text-[11px] font-medium text-sage">
                  Try it with Sidekick
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
