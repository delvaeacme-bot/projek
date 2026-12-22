/**
 * Split-painting stages for the Winter 2026 chapter openers.
 *
 * Each chapter painting is cut into a clean background plate (`base`) plus one
 * or more subject/prop cutouts (full-canvas WebP with baked alpha). The base is
 * re-plated behind every cutout, so sliding a cutout reveals backdrop — never a
 * duplicate of the subject. Mobile keeps the single composed painting.
 */
export interface ChapterStageLayer {
  id: string;
  src: string;
  /** Horizontal travel in px across the full scroll range (negative = left). */
  dx: number;
  /** Vertical travel in px across the full scroll range (negative = up). */
  dy: number;
}

export interface ChapterStage {
  base: string;
  layers: ChapterStageLayer[];
  /** Shared intrinsic canvas ratio of the base plate and every WebP cutout. */
  aspect: string;
}

const dir = "/sites/shopify-winter2026/chapters";
const DEFAULT_STAGE_ASPECT = "1800 / 1113";

function stage(
  chapter: string,
  layers: Array<[id: string, dx: number, dy: number]>,
  aspect: string = DEFAULT_STAGE_ASPECT,
): ChapterStage {
  return {
    base: `${dir}/${chapter}-base.webp`,
    layers: layers.map(([id, dx, dy]) => ({
      id,
      src: `${dir}/${chapter}-layer-${id}.webp`,
      dx,
      dy,
    })),
    aspect,
  };
}

export const CHAPTER_STAGES: Record<string, ChapterStage> = {
  agentic: stage(
    "agentic",
    [
      ["window", -8, 16],
      ["figure", 6, -30],
    ],
    "1800 / 1013",
  ),
  b2b: stage("b2b", [
    ["man", 8, -32],
    ["woman", -8, -28],
    ["laptop", 14, -18],
  ]),
  checkout: stage("checkout", [
    ["figure", -6, -32],
    ["hand", 16, -24],
  ]),
  developer: stage("developer", [
    ["hand", 14, -22],
    ["figure", 0, -20],
    ["head", 8, -30],
  ]),
  finance: stage("finance", [
    ["coins", 10, -34],
    ["phone", 12, -26],
    ["figure", 0, -30],
  ]),
  sidekick: stage("sidekick", [
    ["laptop", 14, -20],
    ["figure", 0, -30],
  ]),
  online: stage("online", [
    ["monitor", -14, -18],
    ["tablet", 16, -20],
    ["figure", 0, -30],
  ]),
  retail: stage("retail", [
    ["column", -8, 10],
    ["counter", 6, -18],
  ]),
  marketing: stage("marketing", [
    ["billboard", -10, 14],
    ["figure", 4, -26],
  ]),
  "shop-app": stage("shopapp", [
    ["horse", -8, -26],
    ["figure", 0, -30],
    ["phone", 12, -24],
  ]),
  shipping: stage("shipping", [
    ["tower", -8, 12],
    ["box", 6, -32],
    ["cheetah", 0, -26],
  ]),
  operations: stage("operations", [
    ["left", 8, -26],
    ["right", -8, -26],
  ]),
};