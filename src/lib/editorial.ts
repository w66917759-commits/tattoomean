import { siteConfig } from "@/lib/site";

export const editorialStandards = {
  contentType: "Independent tattoo planning guide",
  reviewStatus:
    "Not reviewed by licensed tattoo artists or medical professionals",
  lastUpdated: siteConfig.lastModified,
  lastUpdatedLabel: "July 3, 2026",
  painRatingMethod:
    "Pain scores are editorial estimates based on commonly reported placement comparisons, public tattoo community feedback patterns, and general placement characteristics — not clinical measurements.",
  durabilityMethod:
    "Aging and fading notes reflect typical placement friction, line weight, and contrast tradeoffs described in common tattoo planning discussions.",
  imageNote:
    "Reference images are editorial illustrations or licensed stock-style visuals for planning context. They are not photos of specific client work unless noted.",
  correctionEmail: "hello@tattoomean.com",
} as const;

export const priorityGuideSlugs = [
  "medusa-tattoo-meaning",
  "semicolon-tattoo-meaning",
  "forearm-tattoo-pain",
  "forearm-tattoos",
  "fine-line-tattoos",
  "finger-tattoo-fading",
  "rib-tattoo-pain",
  "fine-line-tattoo-aging",
  "minimalist-tattoos",
  "wrist-tattoos",
] as const;
