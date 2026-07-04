export type DeepGuideContent = {
  decisionTable?: {
    columns: string[];
    rows: string[][];
  };
  commonMistakes?: string[];
  sizeGuide?: string[];
  goodFitFor?: string[];
  notIdealFor?: string[];
  referenceNote?: string;
};

export type HubDeepContent = {
  methodologyNote?: string;
  decisionTable?: DeepGuideContent["decisionTable"];
  commonMistakes?: string[];
};

export const guideDeepContent: Record<string, DeepGuideContent> = {
  "medusa-tattoo-meaning": {
    decisionTable: {
      columns: ["If you want…", "Consider", "Skip if…"],
      rows: [
        [
          "Protection symbolism",
          "Medusa head with snakes framing the face",
          "You only want a cute aesthetic with no darker tone",
        ],
        [
          "Subtle daily visibility",
          "Fine line Medusa on forearm (3–5 in)",
          "You need a design under 2 in with portrait detail",
        ],
        [
          "Bold statement piece",
          "Blackwork or realism on thigh/back (6+ in)",
          "You are not ready for a larger session or budget",
        ],
      ],
    },
    sizeGuide: [
      "Portrait Medusa: plan at least 4–6 inches tall so snake and facial detail stay readable.",
      "Minimal eyes/snake motif: can work around 1.5–2.5 inches if line weight stays bold enough.",
      "Ornamental blackwork: scale with available flat skin — forearm inner vs outer changes composition.",
    ],
    commonMistakes: [
      "Choosing a tiny sternum piece with full snake hair detail — detail competes in a small area.",
      "Pairing ultra-fine line with heavy shading in the same small design — contrast can muddy over time.",
      "Picking Medusa only for trend value without aligning on the protection/survival meaning.",
    ],
    goodFitFor: [
      "People drawn to mythology and feminine-power symbolism",
      "Readers okay with a darker, more intense visual tone",
      "Those with space for at least a medium-sized portrait or bold symbol",
    ],
    notIdealFor: [
      "First tattoos where you want the softest, most neutral symbol possible",
      "Very small finger or hand placements needing micro portrait detail",
      "Anyone uncomfortable with gothic or confrontational imagery at work",
    ],
    referenceNote:
      "Symbolism summaries draw on widely cited Medusa myth interpretations (protection, transformation, survival) and common tattoo-community usage — not a single authoritative source.",
  },
  "semicolon-tattoo-meaning": {
    decisionTable: {
      columns: ["Placement", "Visibility", "Sizing tip"],
      rows: [
        ["Wrist (inner)", "High in daily life", "Keep mark 0.5–1 in; avoid hairline overlap"],
        ["Forearm", "Medium–high", "1–2 in works; room for tiny script pairing"],
        ["Behind ear", "Low unless hair up", "Tiny mark only; limited touch-up access"],
        ["Ankle", "Seasonal", "Simple semicolon; avoid wrapping around bone"],
      ],
    },
    sizeGuide: [
      "Standalone semicolon: often 0.25–0.75 inches — smaller only if line weight is bold.",
      "With short script: allow 2–4 inches horizontal so punctuation does not crowd letters.",
      "Finger semicolon: high fade risk; forearm or wrist usually holds readability better.",
    ],
    commonMistakes: [
      "Placing a hairline-fine semicolon on fingers and expecting it to stay crisp.",
      "Adding butterfly or script without leaving negative space between elements.",
      "Choosing a highly visible spot before thinking through workplace or family context.",
    ],
    goodFitFor: [
      "People who want a small, personal continuation/resilience symbol",
      "Readers comfortable with the semicolon project's broader mental-health association",
      "Those preferring minimalist or fine line styles",
    ],
    notIdealFor: [
      "Anyone who wants a large, decorative centerpiece tattoo",
      "Placements with heavy friction (fingers, palms) when longevity matters",
      "Readers who prefer symbols with no public awareness or shared meaning",
    ],
    referenceNote:
      "The semicolon-as-continuation meaning is widely associated with the Semicolon Project; this guide describes common tattoo usage, not a clinical or therapeutic claim.",
  },
  "forearm-tattoo-pain": {
    decisionTable: {
      columns: ["Forearm zone", "Typical feel", "First-timer note"],
      rows: [
        ["Outer forearm", "Often ~3/10", "Common starter zone; flat and approachable"],
        ["Inner forearm", "Moderate", "Can feel sharper near wrist crease"],
        ["Near elbow ditch", "Higher sensitivity", "Save for later if pain tolerance is unknown"],
      ],
    },
    commonMistakes: [
      "Assuming the whole forearm feels the same — inner vs outer can differ noticeably.",
      "Booking a 6-hour forearm wrap as a first session without planning breaks.",
      "Ignoring that forearm visibility is medium–high in most workplaces.",
    ],
    goodFitFor: [
      "First tattoos with simple to medium designs",
      "Scripts, florals, animals, and medium symbolic pieces",
      "People who want to see the tattoo daily without neck/hand exposure",
    ],
    notIdealFor: [
      "Those who need completely hidden placement year-round",
      "Very large realism pieces that may need multiple long sessions",
    ],
    referenceNote:
      "Pain ratings aggregate common community reports; individual pain varies with artist technique, session length, and personal sensitivity.",
  },
  "forearm-tattoos": {
    decisionTable: {
      columns: ["Design type", "Suggested size", "Why forearm works"],
      rows: [
        ["Small symbol", "1–2 in", "Flat canvas; easy to size up if needed"],
        ["Script / quote", "3–6 in long", "Readable line length without rib pain"],
        ["Animal wrap (snake)", "4–8 in", "Natural curve along the arm"],
        ["Fine line floral", "2–4 in", "Enough space for spacing that ages better"],
      ],
    },
    sizeGuide: [
      "Inner forearm: great for text you want to read yourself; mind wrist flex lines.",
      "Outer forearm: better for designs you want others to see in short sleeves.",
      "Leave at least 0.5 in margin from wrist and elbow to reduce distortion over time.",
    ],
    commonMistakes: [
      "Cramming a full portrait into under 3 inches on the forearm.",
      "Choosing inner forearm for a design meant to face outward in photos.",
      "Skipping sun protection after healing — forearm gets steady UV exposure.",
    ],
    goodFitFor: [
      "First tattoos and medium-complexity designs",
      "Symbols, scripts, florals, and illustrative pieces",
      "People who want visibility without hand/neck commitment",
    ],
    notIdealFor: [
      "Roles requiring fully covered forearms at all times",
      "Huge back-piece compositions forced onto a forearm canvas",
    ],
    referenceNote:
      "Placement advice reflects common artist and community recommendations for flat, accessible arm skin.",
  },
  "fine-line-tattoos": {
    decisionTable: {
      columns: ["Design", "Minimum readable size", "Placement"],
      rows: [
        ["Single-line symbol", "1–2 in", "Forearm, upper arm"],
        ["Delicate floral", "2.5–4 in", "Shoulder, rib (if size allows)"],
        ["Micro script", "Avoid under 1 in tall", "Not ideal on fingers"],
        ["Ornamental pattern", "3+ in", "Areas with stable, low-friction skin"],
      ],
    },
    commonMistakes: [
      "Requesting hairline lines on fingers or palms where fade risk is high.",
      "Choosing low-contrast grey-only fine line with no room to thicken later.",
      "Sizing for today's trend photo instead of 5–10 year readability.",
    ],
    goodFitFor: [
      "Subtle symbols, botanicals, and modern minimal aesthetics",
      "Placements with moderate UV and friction (forearm, upper arm)",
      "Designs with intentional negative space",
    ],
    notIdealFor: [
      "High-friction zones (fingers, hands, feet)",
      "Highly detailed portraits at very small scale",
      "Anyone who wants maximum long-term contrast without touch-ups",
    ],
    referenceNote:
      "Fine line durability notes reflect common artist guidance on line weight, spacing, and placement — outcomes still depend on skin, aftercare, and artist skill.",
  },
  "finger-tattoo-fading": {
    decisionTable: {
      columns: ["Finger zone", "Fade risk", "Design that survives better"],
      rows: [
        ["Side of finger", "High", "Bold simple symbol, limited detail"],
        ["Knuckles", "Very high", "Block letters or solid shapes only"],
        ["Ring band", "High", "Thick continuous line, not hairline"],
        ["Alternative: wrist", "Medium", "Same symbol, usually better longevity"],
      ],
    },
    sizeGuide: [
      "Finger tattoos: think 0.25–0.75 in simple marks — not miniature portraits.",
      "Line weight should be bolder than fine-line forearm work.",
      "If the design needs detail, move to wrist or forearm at 2–3× the size.",
    ],
    commonMistakes: [
      "Copying Instagram finger tattoos without accounting for touch-up frequency.",
      "Placing text along knuckles where skin stretches and sheds ink faster.",
      "Expecting fine-line floral detail to hold on hands long term.",
    ],
    goodFitFor: [
      "Bold initials, bands, or symbols with low detail",
      "People who accept touch-ups and visible aging",
      "High-visibility, expressive placements",
    ],
    notIdealFor: [
      "First tattoos when longevity is the top priority",
      "Fine line, script-heavy, or shading-dependent designs",
      "Roles where hand ink must stay invisible",
    ],
    referenceNote:
      "Finger fade risk is among the most consistently reported placement issues in tattoo community discussions and artist aftercare guidance.",
  },
  "rib-tattoo-pain": {
    decisionTable: {
      columns: ["Factor", "Effect on session", "Planning tip"],
      rows: [
        ["Breathing movement", "Sharp sensation on inhale", "Practice steady breathing; shorter sessions help"],
        ["Bone proximity", "Higher reported pain", "Not ideal as a first placement"],
        ["Design length", "Longer = more endurance", "Split vertical scripts across sessions"],
      ],
    },
    commonMistakes: [
      "Choosing ribs for a first tattoo because the design looks elegant online.",
      "Scheduling a long script session without breaks on both sides.",
      "Ignoring that bra/waistband friction can affect healing comfort.",
    ],
    goodFitFor: [
      "Vertical scripts, florals, and ornamental pieces",
      "People with prior tattoo experience and pain tolerance",
      "Private placements with lower daily visibility",
    ],
    notIdealFor: [
      "Most first-timer scenarios",
      "Large solid fills in a single session",
      "Anyone with strong ticklish sensitivity on the torso",
    ],
    referenceNote:
      "Rib pain is frequently cited as 7–9/10 in community comparisons; ratings here use an ~8/10 editorial estimate.",
  },
  "fine-line-tattoo-aging": {
    decisionTable: {
      columns: ["Factor", "Aging impact", "Mitigation"],
      rows: [
        ["Line weight too light", "Lines soften visually", "Start slightly bolder than reference photos"],
        ["Tight spacing", "Details merge", "Add negative space between elements"],
        ["Sun exposure", "Faster fade appearance", "SPF on healed tattoos; choose covered placements"],
        ["Tiny scale", "Loss of clarity", "Increase size or simplify design"],
      ],
    },
    commonMistakes: [
      "Treating fine line the same as blackwork for longevity expectations.",
      "Placing delicate work on hands because the reference photo was fresh.",
      "Skipping touch-up planning when the design is under 2 inches with detail.",
    ],
    goodFitFor: [
      "Readers who want a delicate look and accept medium durability",
      "Designs with clear spacing on forearm, upper arm, or thigh",
      "Symbols that still read if lines soften slightly",
    ],
    notIdealFor: [
      "Maximum set-and-forget durability requirements",
      "Micro detail on high-friction placements",
    ],
    referenceNote:
      "Aging notes summarize common artist guidance; healed appearance varies by ink, skin type, and lifestyle.",
  },
  "minimalist-tattoos": {
    decisionTable: {
      columns: ["Style", "Size floor", "Best placement"],
      rows: [
        ["Single symbol", "1–2 in", "Forearm, ankle, shoulder"],
        ["Tiny word", "2–3 in wide", "Forearm, rib (if readable)"],
        ["Geometric mark", "1.5–2.5 in", "Wrist (bold lines), upper arm"],
      ],
    },
    commonMistakes: [
      "Going too small because minimalist references are zoomed in online.",
      "Low contrast grey ink on pale skin with no plan for readability.",
      "Stacking multiple tiny symbols without healing gaps on one area.",
    ],
    goodFitFor: [
      "First tattoos with simple shapes or words",
      "Symbolic designs (semicolon, star, initial)",
      "People who want subtle, versatile ink",
    ],
    notIdealFor: [
      "Complex detail that needs realism or heavy shading",
      "Finger/hand placements when longevity is critical",
    ],
    referenceNote:
      "Minimalist success usually depends on bold-enough lines for the size — a common artist consultation point.",
  },
  "wrist-tattoos": {
    decisionTable: {
      columns: ["Wrist area", "Pain (~)", "Visibility"],
      rows: [
        ["Inner wrist", "5/10", "High; often visible in short sleeves"],
        ["Outer wrist", "Moderate", "High; mind watch/bracelet overlap"],
        ["Near palm crease", "Sharper", "Higher fade/movement risk"],
      ],
    },
    sizeGuide: [
      "Small symbols: 1–2 inches, placed away from the flex crease if possible.",
      "Short words: allow horizontal space so letters do not wrap awkwardly.",
      "Semicolon and similar marks: popular here — keep line weight readable.",
    ],
    commonMistakes: [
      "Placing text exactly where a watch sits daily.",
      "Choosing inner wrist for a design meant to face outward.",
      "Ultra-tiny fine line without planning for touch-ups.",
    ],
    goodFitFor: [
      "Meaningful small symbols and short script",
      "Moderate visibility without hand-tattoo commitment",
      "Many first-timer scenarios with simple designs",
    ],
    notIdealFor: [
      "Large compositions needing wide flat canvas",
      "Roles requiring completely hidden tattoos year-round",
    ],
    referenceNote:
      "Wrist placement blends moderate pain with high visibility — a common choice for semicolon and minimalist symbols.",
  },
};

export const hubDeepContent: Partial<Record<string, HubDeepContent>> = {
  pain: {
    methodologyNote:
      "Ratings compare commonly reported placement pain from tattoo community discussions and editorial placement guides. They are not medical pain scales. Session length, artist technique, stress, and sleep can shift any single experience.",
    decisionTable: {
      columns: ["Your priority", "Start here", "Avoid for now"],
      rows: [
        ["Lowest pain first tattoo", "Outer forearm or thigh", "Ribs, spine, sternum"],
        ["Hidden but manageable", "Upper arm, thigh", "Hands, fingers, neck"],
        ["Maximum expression", "Forearm, hand (accept tradeoffs)", "Do not chase pain for bragging rights"],
      ],
    },
    commonMistakes: [
      "Treating a pain chart as a guarantee instead of a planning range.",
      "Choosing ribs or spine for a first tattoo because the design photo looked good.",
      "Comparing your pain tolerance to someone else's session story online.",
    ],
  },
};

export function getGuideDeepContent(slug: string): DeepGuideContent | undefined {
  return guideDeepContent[slug];
}

export function getHubDeepContent(hubKey: string): HubDeepContent | undefined {
  return hubDeepContent[hubKey];
}
