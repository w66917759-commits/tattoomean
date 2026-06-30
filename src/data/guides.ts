export type HubKey =
  | "meanings"
  | "pain"
  | "placement"
  | "styles"
  | "durability";

export type SnapshotItem = {
  label: string;
  value: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type GuideSection = {
  heading: string;
  body?: string[];
  bullets?: string[];
};

export type RelatedLink = {
  title: string;
  href: string;
  summary: string;
};

export type DecisionScore = {
  label: string;
  value: string;
  note: string;
  percent: number;
};

export type DecisionProfile = {
  pain: string;
  visibility: string;
  durability: string;
  firstTimer: string;
  bestPlacements: string;
  bestStyles: string;
  betterAlternatives: string[];
  scoreBreakdown: DecisionScore[];
};

export type DecisionGuideSummary = {
  title: string;
  href: string;
  category: string;
  summary: string;
  profile: DecisionProfile;
};

export type Guide = {
  hubKey: HubKey;
  slug: string;
  title: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  quickAnswer: string;
  quickLabel?: string;
  category: string;
  tags: string[];
  snapshot: SnapshotItem[];
  imageAlt: string;
  sections: GuideSection[];
  faqs: Faq[];
  relatedSlugs: string[];
  relatedLinks?: RelatedLink[];
};

export type Hub = {
  key: HubKey;
  path: string;
  title: string;
  h1: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  cardTitle: string;
  chips: string[];
  table?: ComparisonTable;
};

export type ComparisonTable = {
  columns: string[];
  rows: string[][];
};

export const hubs: Record<HubKey, Hub> = {
  meanings: {
    key: "meanings",
    path: "/tattoo-meanings/",
    title: "Tattoo Meanings",
    h1: "Tattoo Meanings",
    subtitle:
      "Find what popular tattoo symbols mean before you choose a design, placement, or style.",
    metaTitle: "Tattoo Meanings: What Popular Tattoo Designs Symbolize",
    metaDescription:
      "What do popular tattoos mean? Compare symbolism, design ideas, best placements, styles, FAQs, and related tattoo meaning guides.",
    intro:
      "Start with the meaning behind a design, then compare styles, placements, visibility, and practical tradeoffs before booking.",
    cardTitle: "Popular Meaning Guides",
    chips: [
      "Mythology",
      "Animals",
      "Symbols",
      "Flowers",
      "Spiritual",
      "Dark / Gothic",
    ],
  },
  pain: {
    key: "pain",
    path: "/tattoo-pain-chart/",
    title: "Tattoo Pain Chart",
    h1: "Tattoo Pain Chart",
    subtitle:
      "Compare how painful common tattoo placements are reported to feel before choosing a spot.",
    metaTitle: "Tattoo Pain Chart: Least and Most Painful Spots",
    metaDescription:
      "How painful are tattoos by placement? Compare rib, spine, forearm, hand, finger, thigh, and other reported pain ratings.",
    intro:
      "Pain varies by person, artist, session length, and tattoo style. These ratings are general user-reported estimates.",
    cardTitle: "Popular Pain Guides",
    chips: [
      "Least painful",
      "Moderate pain",
      "Most painful",
      "First-timer friendly",
    ],
    table: {
      columns: [
        "Placement",
        "Reported Pain Level",
        "Why It Hurts / Feels Easier",
        "First-Timer Friendly",
      ],
      rows: [
        [
          "Forearm",
          "3/10",
          "Often described as manageable because the area is flatter and less bony.",
          "Yes",
        ],
        [
          "Thigh",
          "4/10",
          "Usually easier for many people, especially on the outer thigh.",
          "Yes",
        ],
        [
          "Rib",
          "8/10",
          "May feel intense because the area is close to bone and moves with breathing.",
          "Low",
        ],
        [
          "Spine",
          "8/10",
          "Often described as sharp or sensitive around the center line of the back.",
          "Low",
        ],
        [
          "Finger",
          "7/10",
          "Small area, thin coverage, and detailed work can feel concentrated.",
          "Medium",
        ],
        [
          "Hand",
          "7/10",
          "Frequently reported as sensitive because of thin coverage and many contours.",
          "Medium",
        ],
      ],
    },
  },
  placement: {
    key: "placement",
    path: "/tattoo-placement/",
    title: "Tattoo Placement Guide",
    h1: "Tattoo Placement Guide",
    subtitle:
      "Compare tattoo placements by pain, visibility, aging risk, design fit, and first-timer friendliness.",
    metaTitle: "Tattoo Placement Guide: Pain, Visibility, Aging",
    metaDescription:
      "Where should you get a tattoo? Compare forearm, wrist, finger, hand, rib, spine, neck, and thigh tattoos by pain, visibility, aging, and fit.",
    intro:
      "Placement changes how a tattoo feels, how visible it is, and how well the design may hold up visually over time.",
    cardTitle: "Placement Comparison Cards",
    chips: ["Low pain", "High visibility", "Easy to cover", "Durable choices"],
    table: {
      columns: [
        "Placement",
        "Pain",
        "Visibility",
        "Aging / Fading Risk",
        "First-Timer Friendly",
      ],
      rows: [
        ["Forearm", "Low to moderate", "Medium to high", "Good", "Yes"],
        ["Wrist", "Moderate", "High", "Medium", "Usually"],
        ["Finger", "Moderate to high", "High", "High", "Not ideal"],
        ["Hand", "Moderate to high", "High", "High", "Not ideal"],
        ["Rib", "High", "Low to medium", "Good", "Low"],
        ["Spine", "High", "Low", "Good", "Low"],
        ["Neck", "Moderate to high", "Very high", "Medium", "Low"],
        ["Thigh", "Low to moderate", "Low", "Good", "Yes"],
      ],
    },
  },
  styles: {
    key: "styles",
    path: "/tattoo-styles/",
    title: "Tattoo Styles",
    h1: "Tattoo Styles",
    subtitle:
      "Compare popular tattoo styles by look, detail level, placement fit, and long-term readability.",
    metaTitle: "Tattoo Styles Guide: Fine Line, Blackwork, Traditional",
    metaDescription:
      "Which tattoo style should you choose? Compare fine line, blackwork, traditional, minimalist, realism, and geometric tattoos by fit and aging.",
    intro:
      "A style affects the mood of a tattoo, the amount of detail it can hold, and how readable it may stay over time.",
    cardTitle: "Style Cards",
    chips: ["Delicate", "Bold", "Classic", "Minimal", "Detailed"],
    table: {
      columns: [
        "Style",
        "Best For",
        "Detail Level",
        "Aging / Durability",
        "Best Placements",
      ],
      rows: [
        [
          "Fine line",
          "Delicate symbolic designs",
          "High",
          "Medium",
          "Forearm, upper arm, shoulder",
        ],
        [
          "Blackwork",
          "Bold graphic pieces",
          "Medium",
          "High",
          "Arm, leg, back",
        ],
        [
          "Traditional",
          "Readable classic motifs",
          "Medium",
          "High",
          "Arm, calf, chest",
        ],
        [
          "Minimalist",
          "Small clean symbols",
          "Low to medium",
          "Medium",
          "Forearm, ankle, shoulder",
        ],
        [
          "Realism",
          "Portrait-like detail",
          "Very high",
          "Medium",
          "Upper arm, thigh, back",
        ],
        [
          "Geometric",
          "Pattern and symmetry",
          "Medium to high",
          "Medium to high",
          "Forearm, chest, back",
        ],
      ],
    },
  },
  durability: {
    key: "durability",
    path: "/tattoo-durability/",
    title: "Tattoo Durability Guide",
    h1: "Tattoo Durability Guide",
    subtitle:
      "Learn which tattoo styles, placements, and design choices tend to stay readable over time.",
    metaTitle: "Tattoo Durability Guide: Aging, Fading, Readability",
    metaDescription:
      "Do tattoos age well? Compare fading risk, line spread, placement friction, style durability, and design choices that improve readability.",
    intro:
      "Durability here means visual readability: whether lines, contrast, spacing, and detail tend to remain clear over time.",
    cardTitle: "Featured Guides",
    chips: ["Line spread", "Fading risk", "Readable design", "Better spacing"],
    table: {
      columns: ["Topic", "Risk Level", "Main Reason", "Better Alternatives"],
      rows: [
        [
          "Fine line aging",
          "Medium",
          "Tiny lines and dense detail can soften visually.",
          "Slightly larger designs with more spacing",
        ],
        [
          "Finger fading",
          "High",
          "Small surface area and constant friction reduce readability.",
          "Forearm, upper arm, shoulder",
        ],
        [
          "Hand fading",
          "High",
          "High visibility and frequent friction make detail harder to preserve.",
          "Forearm or wrist-adjacent designs",
        ],
        [
          "Blackwork aging",
          "Low to medium",
          "Bold contrast is usually easier to read over time.",
          "Large blackwork shapes with clean spacing",
        ],
        [
          "Color fading",
          "Medium to high",
          "Low contrast colors may lose clarity faster than bold dark shapes.",
          "Higher contrast palettes",
        ],
      ],
    },
  },
};

const hubPathByKey: Record<HubKey, string> = Object.fromEntries(
  Object.values(hubs).map((hub) => [hub.key, hub.path]),
) as Record<HubKey, string>;

function guidePath(hubKey: HubKey, slug: string) {
  return `${hubPathByKey[hubKey]}${slug}/`;
}

function removeEnding(value: string, ending: string) {
  return value.replace(new RegExp(`\\s+${ending}$`, "i"), "").trim();
}

function articleFor(value: string) {
  return /^[aeiou]/i.test(value) ? "an" : "a";
}

function titleCase(value: string) {
  return value
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function titleSubjectWithArticle(value: string) {
  return `${articleFor(value)} ${titleCase(value)}`;
}

function sentenceSubject(value: string) {
  return value.toLowerCase();
}

function meaningSubject(title: string) {
  return `${removeEnding(title, "Tattoo Meaning")} tattoo`;
}

function painSubject(title: string) {
  return `${removeEnding(title, "Tattoo Pain")} tattoos`.toLowerCase();
}

function placementArea(title: string) {
  return removeEnding(title, "Tattoos");
}

function durabilitySubject(title: string) {
  if (title === "Tattoo Styles That Age Well") {
    return "tattoo styles that age well";
  }

  return title
    .replace(/\s+Tattoo\s+Aging$/i, " tattoos")
    .replace(/\s+Tattoo\s+Fading$/i, " tattoos")
    .toLowerCase();
}

function durabilityQuestion(title: string, subject: string) {
  if (title === "Tattoo Styles That Age Well") {
    return "Which tattoo styles age well?";
  }

  return `Do ${subject} hold up well?`;
}

function durabilitySeoQuestion(title: string, subject: string) {
  if (title === "Tattoo Styles That Age Well") {
    return "Which Tattoo Styles Age Well?";
  }

  if (/Fading$/i.test(title)) {
    return `Do ${titleCase(subject)} Fade?`;
  }

  return `Do ${titleCase(subject)} Age Well?`;
}

function meaningGuide(input: {
  slug: string;
  title: string;
  category: string;
  summary: string;
  subtitle?: string;
  quickAnswer: string;
  meanings: string[];
  bestStyles: string[];
  bestPlacements: string[];
  designIdeas: string[];
  thingsToConsider: string[];
  relatedSlugs: string[];
  relatedLinks?: RelatedLink[];
}) {
  const subject = meaningSubject(input.title);
  const subjectInSentence = sentenceSubject(subject);
  const subjectWithArticle = `${articleFor(subject)} ${subjectInSentence}`;
  const titleSubject = titleSubjectWithArticle(subject);

  return {
    hubKey: "meanings" as const,
    slug: input.slug,
    title: input.title,
    subtitle:
      input.subtitle ??
      "What it symbolizes, who it suits, and how to design it.",
    metaTitle: `What Does ${titleSubject} Mean? Symbolism & Ideas`,
    metaDescription: `What does ${subjectWithArticle} mean? Compare ${input.meanings
      .slice(0, 3)
      .join(", ")
      .toLowerCase()}, design ideas, best placements, styles, and planning notes.`,
    summary: input.summary,
    quickAnswer: input.quickAnswer,
    quickLabel: "Quick Answer",
    category: input.category,
    tags: input.meanings.slice(0, 3),
    snapshot: [
      { label: "Symbolism", value: input.meanings.slice(0, 3).join(", ") },
      { label: "Best styles", value: input.bestStyles.join(", ") },
      { label: "Best placements", value: input.bestPlacements.join(", ") },
      { label: "Popular with", value: input.category },
    ],
    imageAlt: `${input.title} tattoo symbolism visual`,
    sections: [
      {
        heading: `What does ${subjectWithArticle} mean?`,
        body: [input.summary, input.quickAnswer],
      },
      {
        heading: "Common interpretations",
        bullets: input.meanings,
      },
      {
        heading: "Design variations",
        bullets: input.designIdeas,
      },
      {
        heading: "Best placements",
        body: [
          "Choose placement based on visibility, available space, and how much detail the design needs.",
        ],
        bullets: input.bestPlacements,
      },
      {
        heading: "Best tattoo styles",
        body: [
          "The same symbol can feel delicate, bold, classic, or dramatic depending on the style.",
        ],
        bullets: input.bestStyles,
      },
      {
        heading: "Things to consider",
        bullets: input.thingsToConsider,
      },
    ],
    faqs: [
      {
        question: `Is ${subjectWithArticle} a good first tattoo?`,
        answer:
          "It can be, especially if the design is readable at a moderate size and placed somewhere you are comfortable seeing often.",
      },
      {
        question: `Where does ${subjectWithArticle} look best?`,
        answer: `${input.bestPlacements.slice(0, 3).join(", ")} are popular options because they give the design enough space and visibility.`,
      },
      {
        question: `What style works well for ${subjectWithArticle}?`,
        answer: `${input.bestStyles.slice(0, 3).join(", ")} are common choices. Pick based on whether you want the piece to feel subtle, bold, or detailed.`,
      },
    ],
    relatedSlugs: input.relatedSlugs,
    relatedLinks: input.relatedLinks,
  } satisfies Guide;
}

function painGuide(input: {
  slug: string;
  title: string;
  rating: string;
  firstTimer: string;
  bestFor: string[];
  watchOut: string[];
  alternatives: string[];
  summary: string;
  relatedSlugs: string[];
}) {
  const subject = painSubject(input.title);

  return {
    hubKey: "pain" as const,
    slug: input.slug,
    title: input.title,
    subtitle: `How painful ${subject} usually feel and what to consider before booking.`,
    metaTitle: `How Painful Are ${titleCase(subject)}? Rating & Alternatives`,
    metaDescription: `How painful are ${subject}? Compare reported pain around ${input.rating}, why this placement can hurt, first-timer fit, design ideas, and alternatives.`,
    summary: input.summary,
    quickAnswer: input.summary,
    quickLabel: "Quick Verdict",
    category: "Pain guide",
    tags: [`Reported pain ${input.rating}`, input.firstTimer, input.bestFor[0]],
    snapshot: [
      { label: "Reported pain", value: input.rating },
      { label: "First-timer friendly", value: input.firstTimer },
      { label: "Best for", value: input.bestFor.join(", ") },
      { label: "Watch out for", value: input.watchOut.join(", ") },
    ],
    imageAlt: `${input.title} placement and reported pain visual`,
    sections: [
      {
        heading: `How painful are ${subject}?`,
        body: [
          `${capitalize(subject)} are often described as ${input.rating} reported pain, but the exact feeling varies by person, artist, session length, and tattoo style.`,
          input.summary,
        ],
      },
      {
        heading: "Why this placement can hurt",
        bullets: input.watchOut,
      },
      {
        heading: "Best tattoo styles for this placement",
        bullets: input.bestFor,
      },
      {
        heading: "Is it good for a first tattoo?",
        body: [
          input.firstTimer === "Yes"
            ? "This placement is commonly considered approachable for first tattoos when the design is not too large or overly detailed."
            : "This placement may be better after you understand your own comfort level with tattoo sessions.",
        ],
      },
      {
        heading: "Better alternatives if you want less pain",
        bullets: input.alternatives,
      },
    ],
    faqs: [
      {
        question: `What is the reported pain level for ${subject}?`,
        answer: `${capitalize(subject)} are generally estimated around ${input.rating}, based on common user-reported placement comparisons.`,
      },
      {
        question: `Are ${subject} first-timer friendly?`,
        answer: `First-timer friendliness is usually rated: ${input.firstTimer}. Design size and session length can change the experience.`,
      },
      {
        question: `What designs work well for ${subject}?`,
        answer: input.bestFor.join(", "),
      },
    ],
    relatedSlugs: input.relatedSlugs,
  } satisfies Guide;
}

function placementGuide(input: {
  slug: string;
  title: string;
  pain: string;
  visibility: string;
  aging: string;
  firstTimer: string;
  bestFor: string[];
  bestStyles: string[];
  designIdeas: string[];
  summary: string;
  relatedSlugs: string[];
  relatedLinks?: RelatedLink[];
}) {
  const area = placementArea(input.title);
  const areaLower = area.toLowerCase();

  return {
    hubKey: "placement" as const,
    slug: input.slug,
    title: input.title,
    subtitle:
      "Pain level, visibility, design ideas, and whether this placement is right for you.",
    metaTitle: `Are ${input.title} a Good Idea? Pain, Visibility & Aging`,
    metaDescription: `Are ${areaLower} tattoos a good idea? Compare pain ${input.pain}, visibility ${input.visibility.toLowerCase()}, aging ${input.aging.toLowerCase()}, best styles, ideas, and beginner fit.`,
    summary: input.summary,
    quickAnswer: input.summary,
    quickLabel: "Quick Verdict",
    category: "Placement guide",
    tags: [input.pain, input.visibility, input.aging],
    snapshot: [
      { label: "Pain", value: input.pain },
      { label: "Visibility", value: input.visibility },
      { label: "Aging", value: input.aging },
      { label: "First-timer friendly", value: input.firstTimer },
      { label: "Best styles", value: input.bestStyles.join(", ") },
    ],
    imageAlt: `${input.title} tattoo placement visual`,
    sections: [
      {
        heading: `Is the ${areaLower} a good tattoo placement?`,
        body: [input.summary],
      },
      {
        heading: `${area} tattoo pain level`,
        body: [`Reported pain is generally ${input.pain.toLowerCase()}.`],
      },
      {
        heading: "Visibility and lifestyle considerations",
        body: [`Visibility is usually ${input.visibility.toLowerCase()}.`],
      },
      {
        heading: `How ${input.title.toLowerCase()} age over time`,
        body: [
          `Long-term readability is generally considered ${input.aging.toLowerCase()} for this placement.`,
        ],
      },
      {
        heading: "Best styles for this placement",
        bullets: input.bestStyles,
      },
      {
        heading: "Good design ideas",
        bullets: input.designIdeas,
      },
      {
        heading: "Pros and cons",
        bullets: [
          `Best for: ${input.bestFor.join(", ")}`,
          `First-timer friendly: ${input.firstTimer}`,
          `Main tradeoff: ${input.visibility} visibility and ${input.pain} reported pain.`,
        ],
      },
    ],
    faqs: [
      {
        question: `Are ${input.title.toLowerCase()} good for beginners?`,
        answer: `Beginner fit is usually: ${input.firstTimer}. Placement visibility and design size matter as much as reported pain.`,
      },
      {
        question: `Do ${input.title.toLowerCase()} age well?`,
        answer: `This placement is generally rated ${input.aging.toLowerCase()} for visual aging, especially when the design has enough spacing.`,
      },
      {
        question: `What designs fit ${input.title.toLowerCase()}?`,
        answer: input.designIdeas.join(", "),
      },
    ],
    relatedSlugs: input.relatedSlugs,
    relatedLinks: input.relatedLinks,
  } satisfies Guide;
}

function styleGuide(input: {
  slug: string;
  title: string;
  bestFor: string;
  detailLevel: string;
  durability: string;
  bestPlacements: string[];
  notIdealFor: string[];
  pros: string[];
  cons: string[];
  summary: string;
  relatedSlugs: string[];
}) {
  return {
    hubKey: "styles" as const,
    slug: input.slug,
    title: input.title,
    subtitle: "Pros, cons, best placements, and how the style may age over time.",
    metaTitle: `Are ${input.title} a Good Idea? Pros, Cons & Aging`,
    metaDescription: `Are ${input.title.toLowerCase()} a good idea? Compare ${input.detailLevel.toLowerCase()} detail, ${input.durability.toLowerCase()} durability, best placements, pros, and cons.`,
    summary: input.summary,
    quickAnswer: input.summary,
    quickLabel: "Quick Verdict",
    category: "Style guide",
    tags: [input.bestFor, input.detailLevel, input.durability],
    snapshot: [
      { label: "Best for", value: input.bestFor },
      { label: "Detail level", value: input.detailLevel },
      { label: "Durability", value: input.durability },
      { label: "Best placements", value: input.bestPlacements.join(", ") },
      { label: "Not ideal for", value: input.notIdealFor.join(", ") },
    ],
    imageAlt: `${input.title} tattoo style visual`,
    sections: [
      {
        heading: `What are ${input.title.toLowerCase()}?`,
        body: [input.summary],
      },
      {
        heading: `${input.title} pros`,
        bullets: input.pros,
      },
      {
        heading: `${input.title} cons`,
        bullets: input.cons,
      },
      {
        heading: "Best placements",
        bullets: input.bestPlacements,
      },
      {
        heading: "Placements to be careful with",
        bullets: input.notIdealFor,
      },
      {
        heading: `Do ${input.title.toLowerCase()} age well?`,
        body: [
          `Durability is generally rated ${input.durability.toLowerCase()}. Size, spacing, contrast, and detail level all affect readability.`,
        ],
      },
    ],
    faqs: [
      {
        question: `Are ${input.title.toLowerCase()} durable?`,
        answer: `They are generally rated ${input.durability.toLowerCase()} for visual durability when sized appropriately.`,
      },
      {
        question: `Where do ${input.title.toLowerCase()} work best?`,
        answer: input.bestPlacements.join(", "),
      },
      {
        question: `Who should consider ${input.title.toLowerCase()}?`,
        answer: `They are best for ${input.bestFor.toLowerCase()}.`,
      },
    ],
    relatedSlugs: input.relatedSlugs,
  } satisfies Guide;
}

function durabilityGuide(input: {
  slug: string;
  title: string;
  risk: string;
  mainRisk: string;
  betterPlacements: string[];
  riskierPlacements: string[];
  designChoice: string;
  summary: string;
  relatedSlugs: string[];
}) {
  const subject = durabilitySubject(input.title);
  const question = durabilitySeoQuestion(input.title, subject);

  return {
    hubKey: "durability" as const,
    slug: input.slug,
    title: input.title,
    subtitle:
      "How this tattoo choice may change visually over time and what to consider before getting one.",
    metaTitle: `${question} Fading Risk & Better Choices`,
    metaDescription: `${question} Compare ${input.risk.toLowerCase()} risk, main fading factors, better placements, riskier placements, and readable design choices.`,
    summary: input.summary,
    quickAnswer: input.summary,
    quickLabel: "Quick Verdict",
    category: "Durability guide",
    tags: [input.risk, input.mainRisk, input.designChoice],
    snapshot: [
      { label: "Aging risk", value: input.risk },
      { label: "Main risk", value: input.mainRisk },
      { label: "Better placements", value: input.betterPlacements.join(", ") },
      {
        label: "Riskier placements",
        value: input.riskierPlacements.join(", "),
      },
      { label: "Best design choice", value: input.designChoice },
    ],
    imageAlt: `${input.title} tattoo durability visual`,
    sections: [
      {
        heading: durabilityQuestion(input.title, subject),
        body: [input.summary],
      },
      {
        heading: "Why tiny details can change over time",
        body: [
          "Very small details, tight spacing, and low contrast can become harder to read visually over time.",
        ],
      },
      {
        heading: "Best placements for durability",
        bullets: input.betterPlacements,
      },
      {
        heading: "Placements to be careful with",
        bullets: input.riskierPlacements,
      },
      {
        heading: "Design choices that may hold up better",
        bullets: [
          input.designChoice,
          "Leave enough negative space.",
          "Avoid squeezing too much detail into a tiny area.",
        ],
      },
      {
        heading: "Pros and cons",
        bullets: [
          `Risk level: ${input.risk}`,
          `Main risk: ${input.mainRisk}`,
          `Better options: ${input.betterPlacements.join(", ")}`,
        ],
      },
    ],
    faqs: [
      {
        question: `What is the main risk with ${subject}?`,
        answer: input.mainRisk,
      },
      {
        question: `Where can ${subject} work better?`,
        answer: input.betterPlacements.join(", "),
      },
      {
        question: "What design choice improves readability?",
        answer: input.designChoice,
      },
    ],
    relatedSlugs: input.relatedSlugs,
  } satisfies Guide;
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export const guides: Guide[] = [
  meaningGuide({
    slug: "medusa-tattoo-meaning",
    title: "Medusa Tattoo Meaning",
    category: "Mythology",
    summary:
      "A Medusa tattoo often symbolizes protection, feminine power, survival, transformation, and resistance against being objectified.",
    quickAnswer:
      "A Medusa tattoo is commonly chosen as a symbol of protection, power, survival, and transformation. It can feel dark, mythological, and deeply personal without needing a large amount of text around it.",
    meanings: ["Protection", "Survival", "Feminine power", "Transformation"],
    bestStyles: ["Fine line", "Blackwork", "Realism"],
    bestPlacements: ["Forearm", "Thigh", "Back", "Sternum"],
    designIdeas: [
      "Medusa portrait with snakes framing the face",
      "Fine line Medusa head",
      "Blackwork Medusa with ornamental details",
      "Minimal Medusa eyes and snake motif",
    ],
    thingsToConsider: [
      "Portrait-style designs need enough space to stay readable.",
      "The symbolism can feel intense, so make sure it matches your intent.",
      "Highly detailed faces usually work better at medium or large sizes.",
    ],
    relatedSlugs: [
      "snake-tattoo-meaning",
      "dagger-tattoo-meaning",
      "fine-line-tattoos",
      "forearm-tattoos",
      "rib-tattoo-pain",
    ],
  }),
  meaningGuide({
    slug: "semicolon-tattoo-meaning",
    title: "Semicolon Tattoo Meaning",
    category: "Symbols",
    summary:
      "A semicolon tattoo usually represents continuation, resilience, and choosing to keep moving forward.",
    quickAnswer:
      "A semicolon tattoo is a small symbol with a direct message: the story continues. It is often chosen for resilience, personal growth, and quiet strength.",
    meanings: ["Continuation", "Resilience", "Hope", "Personal strength"],
    bestStyles: ["Minimalist", "Fine line", "Script"],
    bestPlacements: ["Wrist", "Forearm", "Ankle", "Behind the ear"],
    designIdeas: [
      "Tiny standalone semicolon",
      "Semicolon with a butterfly wing",
      "Semicolon inside a short script design",
      "Minimal symbol on the wrist",
    ],
    thingsToConsider: [
      "Tiny symbols need clean spacing to remain readable.",
      "Choose a placement that matches how private or visible you want the symbol to be.",
    ],
    relatedSlugs: [
      "minimalist-tattoos",
      "fine-line-tattoos",
      "wrist-tattoos",
      "finger-tattoo-fading",
    ],
  }),
  meaningGuide({
    slug: "butterfly-tattoo-meaning",
    title: "Butterfly Tattoo Meaning",
    category: "Animals",
    summary:
      "A butterfly tattoo commonly represents transformation, freedom, softness, beauty, and personal change.",
    quickAnswer:
      "A butterfly tattoo is most often read as a transformation symbol. It can be delicate and optimistic, or more dramatic when paired with darker elements.",
    meanings: ["Transformation", "Freedom", "Beauty", "Growth"],
    bestStyles: ["Fine line", "Traditional", "Color", "Minimalist"],
    bestPlacements: ["Forearm", "Shoulder", "Rib", "Ankle"],
    designIdeas: [
      "Fine line butterfly outline",
      "Butterfly with flowers",
      "Traditional butterfly with bold color",
      "Half butterfly and half ornamental design",
    ],
    thingsToConsider: [
      "Tiny wings can lose detail if the design is too small.",
      "Color and line thickness change the mood of the piece.",
    ],
    relatedSlugs: [
      "fine-line-tattoos",
      "rose-tattoo-meaning",
      "forearm-tattoos",
      "color-tattoo-fading",
    ],
  }),
  meaningGuide({
    slug: "snake-tattoo-meaning",
    title: "Snake Tattoo Meaning",
    category: "Animals",
    summary:
      "A snake tattoo can symbolize transformation, protection, danger, rebirth, wisdom, or controlled power.",
    quickAnswer:
      "A snake tattoo is flexible: it can feel protective, elegant, threatening, or symbolic of change. The meaning depends heavily on pose, style, and what it is paired with.",
    meanings: ["Transformation", "Protection", "Rebirth", "Power"],
    bestStyles: ["Blackwork", "Fine line", "Traditional", "Japanese-inspired"],
    bestPlacements: ["Forearm", "Rib", "Thigh", "Back"],
    designIdeas: [
      "Snake wrapping around the forearm",
      "Snake and dagger",
      "Minimal single-line snake",
      "Snake with flowers or moon shapes",
    ],
    thingsToConsider: [
      "Long designs work well with curved body areas.",
      "Small snakes need enough line weight to avoid looking unclear.",
    ],
    relatedSlugs: [
      "medusa-tattoo-meaning",
      "dagger-tattoo-meaning",
      "forearm-tattoos",
      "blackwork-tattoos",
    ],
  }),
  meaningGuide({
    slug: "moth-tattoo-meaning",
    title: "Moth Tattoo Meaning",
    category: "Dark / Gothic",
    summary:
      "A moth tattoo often symbolizes attraction to light, mystery, transformation, intuition, and the beauty of darker themes.",
    quickAnswer:
      "A moth tattoo is usually more mysterious than a butterfly tattoo. It can represent transformation, night energy, intuition, and being drawn toward something powerful.",
    meanings: ["Mystery", "Transformation", "Intuition", "Attraction"],
    bestStyles: ["Blackwork", "Fine line", "Geometric", "Realism"],
    bestPlacements: ["Sternum", "Forearm", "Back", "Upper arm"],
    designIdeas: [
      "Moth with moon phases",
      "Death-head moth inspired design",
      "Fine line moth with ornamental wings",
      "Symmetrical moth on sternum or back",
    ],
    thingsToConsider: [
      "Symmetry is important for front-facing moth designs.",
      "Wing detail needs enough size to stay readable.",
    ],
    relatedSlugs: [
      "butterfly-tattoo-meaning",
      "blackwork-tattoos",
      "geometric-tattoos",
      "fine-line-tattoo-aging",
    ],
  }),
  meaningGuide({
    slug: "lotus-tattoo-meaning",
    title: "Lotus Tattoo Meaning",
    category: "Spiritual",
    summary:
      "A lotus tattoo often represents growth, renewal, calm strength, balance, and rising above difficult conditions.",
    quickAnswer:
      "A lotus tattoo is a calm, symbolic choice for growth and renewal. It works well as a minimal symbol, ornamental piece, or larger floral design.",
    meanings: ["Growth", "Renewal", "Balance", "Calm strength"],
    bestStyles: ["Fine line", "Minimalist", "Geometric", "Ornamental"],
    bestPlacements: ["Forearm", "Sternum", "Shoulder", "Ankle"],
    designIdeas: [
      "Minimal lotus outline",
      "Lotus with geometric frame",
      "Ornamental lotus sternum design",
      "Lotus with moon or dotwork details",
    ],
    thingsToConsider: [
      "Simple outlines are easier to read at small sizes.",
      "Ornamental designs need balanced spacing.",
    ],
    relatedSlugs: [
      "minimalist-tattoos",
      "geometric-tattoos",
      "forearm-tattoos",
      "fine-line-tattoo-aging",
    ],
  }),
  meaningGuide({
    slug: "dragon-tattoo-meaning",
    title: "Dragon Tattoo Meaning",
    category: "Mythology",
    summary:
      "A dragon tattoo often represents strength, wisdom, protection, ambition, and powerful transformation.",
    quickAnswer:
      "A dragon tattoo is a bold symbol of strength and power. It can feel protective, mythological, elegant, or aggressive depending on style and scale.",
    meanings: ["Strength", "Wisdom", "Protection", "Ambition"],
    bestStyles: ["Blackwork", "Traditional", "Realism", "Japanese-inspired"],
    bestPlacements: ["Back", "Thigh", "Forearm", "Chest"],
    designIdeas: [
      "Large dragon back piece",
      "Dragon wrapping around the forearm",
      "Blackwork dragon silhouette",
      "Traditional dragon with bold shapes",
    ],
    thingsToConsider: [
      "Dragons usually need space because the body shape is long and detailed.",
      "Large pieces are easier to make readable than tiny dragon designs.",
    ],
    relatedSlugs: [
      "traditional-tattoos",
      "blackwork-tattoos",
      "thigh-tattoos",
      "spine-tattoo-pain",
    ],
  }),
  meaningGuide({
    slug: "rose-tattoo-meaning",
    title: "Rose Tattoo Meaning",
    category: "Flowers",
    summary:
      "A rose tattoo can represent love, beauty, grief, devotion, balance, and the contrast between softness and strength.",
    quickAnswer:
      "A rose tattoo is a classic symbol with flexible meaning. It can feel romantic, memorial, bold, delicate, or timeless depending on style.",
    meanings: ["Love", "Beauty", "Balance", "Devotion"],
    bestStyles: ["Traditional", "Fine line", "Blackwork", "Realism"],
    bestPlacements: ["Forearm", "Shoulder", "Rib", "Thigh"],
    designIdeas: [
      "Traditional rose with bold leaves",
      "Fine line single rose",
      "Rose and dagger",
      "Blackwork rose bouquet",
    ],
    thingsToConsider: [
      "Petal detail needs enough size.",
      "A rose can feel very different in bold traditional style versus delicate fine line.",
    ],
    relatedSlugs: [
      "dagger-tattoo-meaning",
      "traditional-tattoos",
      "forearm-tattoos",
      "fine-line-tattoos",
    ],
  }),
  meaningGuide({
    slug: "skull-tattoo-meaning",
    title: "Skull Tattoo Meaning",
    category: "Dark / Gothic",
    summary:
      "A skull tattoo can symbolize mortality, courage, rebellion, change, protection, or acceptance of life's limits.",
    quickAnswer:
      "A skull tattoo does not only mean death. It can also represent courage, change, defiance, and a direct reminder to live intentionally.",
    meanings: ["Mortality", "Courage", "Rebellion", "Change"],
    bestStyles: ["Blackwork", "Traditional", "Realism", "Geometric"],
    bestPlacements: ["Forearm", "Calf", "Thigh", "Back"],
    designIdeas: [
      "Traditional skull with flowers",
      "Blackwork skull",
      "Skull and dagger",
      "Geometric skull outline",
    ],
    thingsToConsider: [
      "Faces and bone structure need enough space to read clearly.",
      "Pairing elements can soften or intensify the meaning.",
    ],
    relatedSlugs: [
      "dagger-tattoo-meaning",
      "moth-tattoo-meaning",
      "blackwork-tattoos",
      "traditional-tattoos",
    ],
  }),
  meaningGuide({
    slug: "dagger-tattoo-meaning",
    title: "Dagger Tattoo Meaning",
    category: "Symbols",
    summary:
      "A dagger tattoo often represents courage, protection, sacrifice, betrayal, sharp focus, or cutting through a difficult chapter.",
    quickAnswer:
      "A dagger tattoo is direct and high-contrast in meaning. It can symbolize protection and courage, or feel darker when paired with snakes, skulls, or roses.",
    meanings: ["Courage", "Protection", "Sacrifice", "Focus"],
    bestStyles: ["Traditional", "Blackwork", "Fine line"],
    bestPlacements: ["Forearm", "Rib", "Calf", "Upper arm"],
    designIdeas: [
      "Dagger through a rose",
      "Snake wrapped around a dagger",
      "Minimal fine line dagger",
      "Traditional dagger with banner",
    ],
    thingsToConsider: [
      "Long vertical shapes fit forearms, calves, and ribs well.",
      "Dagger pairings can make the symbolism softer, romantic, or darker.",
    ],
    relatedSlugs: [
      "snake-tattoo-meaning",
      "rose-tattoo-meaning",
      "skull-tattoo-meaning",
      "forearm-tattoos",
    ],
  }),
  meaningGuide({
    slug: "wolf-tattoo-meaning",
    title: "Wolf Tattoo Meaning",
    category: "Animals",
    summary:
      "A wolf tattoo often represents loyalty, instinct, protection, independence, family bonds, and controlled strength.",
    quickAnswer:
      "A wolf tattoo is usually chosen for loyalty, instinct, and protective strength. It can feel solitary, pack-focused, fierce, or spiritual depending on the pose, expression, and style.",
    meanings: ["Loyalty", "Instinct", "Protection", "Independence"],
    bestStyles: ["Blackwork", "Realism", "Geometric", "Fine line"],
    bestPlacements: ["Forearm", "Upper arm", "Thigh", "Back"],
    designIdeas: [
      "Howling wolf with moon detail",
      "Geometric wolf head",
      "Blackwork wolf silhouette",
      "Wolf and forest scene",
    ],
    thingsToConsider: [
      "Wolf faces need enough space for the eyes and muzzle to read clearly.",
      "A howling pose feels different from a direct stare, so choose the mood first.",
      "Highly realistic fur detail usually works better at medium or large sizes.",
    ],
    relatedSlugs: [
      "moon-tattoo-meaning",
      "raven-tattoo-meaning",
      "blackwork-tattoos",
      "forearm-tattoos",
      "realism-tattoos",
    ],
  }),
  meaningGuide({
    slug: "lion-tattoo-meaning",
    title: "Lion Tattoo Meaning",
    category: "Animals",
    summary:
      "A lion tattoo commonly symbolizes courage, leadership, pride, protection, confidence, and personal authority.",
    quickAnswer:
      "A lion tattoo is a bold symbol of courage and leadership. It works well when you want a design that feels protective, confident, and visually dominant.",
    meanings: ["Courage", "Leadership", "Protection", "Pride"],
    bestStyles: ["Realism", "Blackwork", "Traditional", "Geometric"],
    bestPlacements: ["Chest", "Upper arm", "Back", "Thigh"],
    designIdeas: [
      "Lion head with strong mane detail",
      "Geometric lion portrait",
      "Traditional lion with bold shading",
      "Lion and crown-inspired composition",
    ],
    thingsToConsider: [
      "Lion portraits need size because the mane and face carry the meaning.",
      "A calm lion feels regal while a roaring lion feels more aggressive.",
      "High-detail mane work is easier to read on larger placements.",
    ],
    relatedSlugs: [
      "tiger-tattoo-meaning",
      "eagle-tattoo-meaning",
      "realism-tattoos",
      "thigh-tattoos",
      "tattoo-styles-that-age-well",
    ],
  }),
  meaningGuide({
    slug: "eagle-tattoo-meaning",
    title: "Eagle Tattoo Meaning",
    category: "Animals",
    summary:
      "An eagle tattoo often represents freedom, vision, courage, ambition, focus, and rising above limits.",
    quickAnswer:
      "An eagle tattoo is usually read as a freedom and vision symbol. Open wings feel expansive and powerful, while a smaller eagle head can feel focused and sharp.",
    meanings: ["Freedom", "Vision", "Courage", "Ambition"],
    bestStyles: ["Traditional", "Blackwork", "Realism", "Fine line"],
    bestPlacements: ["Chest", "Back", "Forearm", "Shoulder"],
    designIdeas: [
      "Spread-wing eagle across the chest",
      "Traditional eagle with bold lines",
      "Eagle head profile",
      "Minimal eagle in flight",
    ],
    thingsToConsider: [
      "Wing span needs enough horizontal space to avoid looking cramped.",
      "Traditional eagles stay readable because they use simplified shapes.",
      "Small eagle designs work best when the silhouette is clear.",
    ],
    relatedSlugs: [
      "phoenix-tattoo-meaning",
      "lion-tattoo-meaning",
      "traditional-tattoos",
      "blackwork-tattoos",
      "forearm-tattoos",
    ],
  }),
  meaningGuide({
    slug: "phoenix-tattoo-meaning",
    title: "Phoenix Tattoo Meaning",
    category: "Mythology",
    summary:
      "A phoenix tattoo often symbolizes renewal, resilience, transformation, rebirth, endurance, and a powerful new chapter.",
    quickAnswer:
      "A phoenix tattoo is a dramatic transformation symbol. It can mark renewal and resilience while giving the artist room for wings, flame shapes, and movement.",
    meanings: ["Renewal", "Transformation", "Resilience", "Rebirth"],
    bestStyles: ["Color", "Blackwork", "Traditional", "Realism"],
    bestPlacements: ["Back", "Thigh", "Rib", "Upper arm"],
    designIdeas: [
      "Phoenix rising with flame shapes",
      "Blackwork phoenix silhouette",
      "Color phoenix with sweeping tail feathers",
      "Minimal phoenix wing motif",
    ],
    thingsToConsider: [
      "The wings and tail need space to show movement.",
      "Color can make the design feel fiery, but contrast still matters for readability.",
      "Very small phoenix designs may lose the bird shape and look abstract.",
    ],
    relatedSlugs: [
      "dragon-tattoo-meaning",
      "eagle-tattoo-meaning",
      "color-tattoo-fading",
      "thigh-tattoos",
      "traditional-tattoos",
    ],
  }),
  meaningGuide({
    slug: "owl-tattoo-meaning",
    title: "Owl Tattoo Meaning",
    category: "Animals",
    summary:
      "An owl tattoo commonly represents wisdom, observation, mystery, intuition, patience, and quiet awareness.",
    quickAnswer:
      "An owl tattoo is often chosen for wisdom and watchfulness. It can feel mysterious, academic, protective, or nocturnal depending on the eyes, wings, and surrounding elements.",
    meanings: ["Wisdom", "Observation", "Mystery", "Intuition"],
    bestStyles: ["Blackwork", "Geometric", "Realism", "Fine line"],
    bestPlacements: ["Forearm", "Upper arm", "Chest", "Back"],
    designIdeas: [
      "Owl eyes with moon detail",
      "Geometric owl face",
      "Realistic owl perched on a branch",
      "Fine line owl with ornamental wings",
    ],
    thingsToConsider: [
      "Owl eyes are the focal point, so avoid making them too small.",
      "Symmetry helps front-facing owl designs feel intentional.",
      "Fine feather detail needs clean spacing.",
    ],
    relatedSlugs: [
      "moon-tattoo-meaning",
      "raven-tattoo-meaning",
      "geometric-tattoos",
      "forearm-tattoos",
      "fine-line-tattoos",
    ],
  }),
  meaningGuide({
    slug: "raven-tattoo-meaning",
    title: "Raven Tattoo Meaning",
    category: "Dark / Gothic",
    summary:
      "A raven tattoo often represents mystery, intelligence, memory, transformation, shadow themes, and quiet power.",
    quickAnswer:
      "A raven tattoo is a dark symbolic choice that can feel intelligent, watchful, and mythic. It works especially well in blackwork, silhouette, and moody illustrative styles.",
    meanings: ["Mystery", "Intelligence", "Transformation", "Memory"],
    bestStyles: ["Blackwork", "Fine line", "Realism", "Traditional"],
    bestPlacements: ["Forearm", "Shoulder", "Back", "Rib"],
    designIdeas: [
      "Raven in flight",
      "Blackwork raven silhouette",
      "Raven with moon or branch detail",
      "Raven skull-inspired composition",
    ],
    thingsToConsider: [
      "A strong silhouette keeps the raven readable at smaller sizes.",
      "Dark fills need thoughtful spacing so the shape does not become muddy.",
      "Pairing with moons or branches can make the symbolism clearer.",
    ],
    relatedSlugs: [
      "moth-tattoo-meaning",
      "wolf-tattoo-meaning",
      "blackwork-tattoos",
      "fine-line-tattoo-aging",
      "rib-tattoos",
    ],
  }),
  meaningGuide({
    slug: "tiger-tattoo-meaning",
    title: "Tiger Tattoo Meaning",
    category: "Animals",
    summary:
      "A tiger tattoo often symbolizes courage, power, independence, focus, intensity, and protective energy.",
    quickAnswer:
      "A tiger tattoo is usually chosen for strength and intensity. It can feel fierce, elegant, protective, or disciplined depending on the expression and amount of detail.",
    meanings: ["Power", "Courage", "Independence", "Focus"],
    bestStyles: ["Traditional", "Realism", "Blackwork", "Japanese-inspired"],
    bestPlacements: ["Thigh", "Back", "Upper arm", "Chest"],
    designIdeas: [
      "Tiger head with bold stripes",
      "Crawling tiger across the thigh",
      "Traditional tiger with simplified shapes",
      "Blackwork tiger eye detail",
    ],
    thingsToConsider: [
      "Stripes need enough contrast and spacing.",
      "A tiger face requires more room than a simple paw or eye motif.",
      "The expression changes the meaning from calm confidence to aggression.",
    ],
    relatedSlugs: [
      "lion-tattoo-meaning",
      "dragon-tattoo-meaning",
      "traditional-tattoos",
      "thigh-tattoos",
      "tattoo-styles-that-age-well",
    ],
  }),
  meaningGuide({
    slug: "moon-tattoo-meaning",
    title: "Moon Tattoo Meaning",
    category: "Spiritual",
    summary:
      "A moon tattoo commonly represents change, cycles, intuition, calm energy, time, and the quieter side of personal growth.",
    quickAnswer:
      "A moon tattoo is a soft symbol for cycles, intuition, and change. It can be tiny and minimal, or expanded with stars, flowers, animals, and ornamental detail.",
    meanings: ["Cycles", "Intuition", "Change", "Calm energy"],
    bestStyles: ["Fine line", "Minimalist", "Blackwork", "Ornamental"],
    bestPlacements: ["Wrist", "Forearm", "Rib", "Ankle"],
    designIdeas: [
      "Tiny crescent moon",
      "Moon phases along the forearm",
      "Moon with flowers",
      "Blackwork moon and moth design",
    ],
    thingsToConsider: [
      "Tiny crescents should use clean spacing so the shape stays crisp.",
      "Moon phases work best when each phase has enough room.",
      "Pairings can shift the mood from soft to mystical or gothic.",
    ],
    relatedSlugs: [
      "star-tattoo-meaning",
      "moth-tattoo-meaning",
      "lotus-tattoo-meaning",
      "fine-line-tattoos",
      "wrist-tattoos",
    ],
  }),
  meaningGuide({
    slug: "sun-tattoo-meaning",
    title: "Sun Tattoo Meaning",
    category: "Spiritual",
    summary:
      "A sun tattoo often represents energy, clarity, optimism, life force, confidence, and a visible sense of direction.",
    quickAnswer:
      "A sun tattoo is usually a bright symbol of energy and clarity. It can feel minimal, spiritual, bold, or ornamental depending on the rays and line weight.",
    meanings: ["Energy", "Clarity", "Optimism", "Confidence"],
    bestStyles: ["Minimalist", "Fine line", "Geometric", "Traditional"],
    bestPlacements: ["Forearm", "Shoulder", "Chest", "Ankle"],
    designIdeas: [
      "Minimal sun outline",
      "Sun and moon pairing",
      "Geometric sun with rays",
      "Traditional sun face",
    ],
    thingsToConsider: [
      "Thin rays can blur together if the design is too small.",
      "A sun face feels more symbolic than a simple circle-and-rays design.",
      "High symmetry makes simple sun designs feel cleaner.",
    ],
    relatedSlugs: [
      "moon-tattoo-meaning",
      "star-tattoo-meaning",
      "geometric-tattoos",
      "forearm-tattoos",
      "minimalist-tattoos",
    ],
  }),
  meaningGuide({
    slug: "star-tattoo-meaning",
    title: "Star Tattoo Meaning",
    category: "Symbols",
    summary:
      "A star tattoo commonly symbolizes guidance, hope, ambition, protection, dreams, and finding direction.",
    quickAnswer:
      "A star tattoo is a compact symbol for guidance and hope. It works well as a tiny mark, constellation, ornamental detail, or part of a larger night-sky design.",
    meanings: ["Guidance", "Hope", "Ambition", "Direction"],
    bestStyles: ["Minimalist", "Fine line", "Traditional", "Geometric"],
    bestPlacements: ["Wrist", "Forearm", "Ankle", "Behind the ear"],
    designIdeas: [
      "Tiny single star",
      "Small constellation",
      "Traditional nautical star",
      "Stars around a moon or quote",
    ],
    thingsToConsider: [
      "Very tiny stars should stay simple.",
      "Constellations need enough spacing between points.",
      "Sharp corners and clean line weight matter for readability.",
    ],
    relatedSlugs: [
      "moon-tattoo-meaning",
      "sun-tattoo-meaning",
      "compass-tattoo-meaning",
      "minimalist-tattoos",
      "finger-tattoo-fading",
    ],
  }),
  meaningGuide({
    slug: "cross-tattoo-meaning",
    title: "Cross Tattoo Meaning",
    category: "Spiritual",
    summary:
      "A cross tattoo often represents faith, devotion, remembrance, sacrifice, grounding, and a personal spiritual anchor.",
    quickAnswer:
      "A cross tattoo is a direct spiritual symbol. It can be minimal and private, bold and visible, or combined with flowers, script, wings, or ornamental detail.",
    meanings: ["Faith", "Devotion", "Remembrance", "Grounding"],
    bestStyles: ["Minimalist", "Fine line", "Traditional", "Blackwork"],
    bestPlacements: ["Forearm", "Chest", "Wrist", "Upper arm"],
    designIdeas: [
      "Simple fine line cross",
      "Cross with script",
      "Cross and flowers",
      "Blackwork cross with rays",
    ],
    thingsToConsider: [
      "Decide whether the symbol should feel private or clearly visible.",
      "Script pairings need enough room to remain legible.",
      "A very thin cross can fade visually on high-friction placements.",
    ],
    relatedSlugs: [
      "angel-tattoo-meaning",
      "heart-tattoo-meaning",
      "fine-line-tattoos",
      "forearm-tattoos",
      "wrist-tattoos",
    ],
  }),
  meaningGuide({
    slug: "angel-tattoo-meaning",
    title: "Angel Tattoo Meaning",
    category: "Spiritual",
    summary:
      "An angel tattoo often represents protection, guidance, remembrance, innocence, faith, and watching over someone important.",
    quickAnswer:
      "An angel tattoo is usually read as a protection or remembrance symbol. Wings, halos, figures, and script can make it feel soft, sacred, memorial, or dramatic.",
    meanings: ["Protection", "Guidance", "Remembrance", "Faith"],
    bestStyles: ["Fine line", "Realism", "Blackwork", "Traditional"],
    bestPlacements: ["Upper arm", "Back", "Chest", "Forearm"],
    designIdeas: [
      "Angel wings on the back or shoulder",
      "Small halo and wing symbol",
      "Cherub-inspired figure",
      "Angel with script or date-free lettering",
    ],
    thingsToConsider: [
      "Full angel figures need more space than wing symbols.",
      "Wing feathers can become crowded if the design is too small.",
      "Keep lettering short if it shares space with detailed wings.",
    ],
    relatedSlugs: [
      "cross-tattoo-meaning",
      "heart-tattoo-meaning",
      "realism-tattoos",
      "fine-line-tattoos",
      "spine-tattoos",
    ],
  }),
  meaningGuide({
    slug: "heart-tattoo-meaning",
    title: "Heart Tattoo Meaning",
    category: "Symbols",
    summary:
      "A heart tattoo can represent love, devotion, memory, passion, vulnerability, and choosing to keep something close.",
    quickAnswer:
      "A heart tattoo is a simple but flexible love symbol. It can be sweet, memorial, romantic, rebellious, or bold depending on the style and pairings.",
    meanings: ["Love", "Devotion", "Memory", "Passion"],
    bestStyles: ["Minimalist", "Traditional", "Fine line", "Blackwork"],
    bestPlacements: ["Wrist", "Forearm", "Rib", "Chest"],
    designIdeas: [
      "Tiny outline heart",
      "Traditional heart with banner",
      "Sacred-heart-inspired design",
      "Heart with flowers or dagger",
    ],
    thingsToConsider: [
      "A tiny heart works best when the outline is not too delicate.",
      "Banners and script need more space than a standalone heart.",
      "Pairing with a dagger, rose, or flame changes the tone strongly.",
    ],
    relatedSlugs: [
      "rose-tattoo-meaning",
      "dagger-tattoo-meaning",
      "cross-tattoo-meaning",
      "traditional-tattoos",
      "wrist-tattoos",
    ],
  }),
  meaningGuide({
    slug: "cherry-blossom-tattoo-meaning",
    title: "Cherry Blossom Tattoo Meaning",
    category: "Flowers",
    summary:
      "A cherry blossom tattoo often represents beauty, impermanence, renewal, softness, memory, and appreciating a brief moment.",
    quickAnswer:
      "A cherry blossom tattoo is a delicate flower symbol tied to beauty and change. It works well as a small branch, soft floral accent, or larger flowing piece.",
    meanings: ["Beauty", "Impermanence", "Renewal", "Softness"],
    bestStyles: ["Fine line", "Color", "Traditional", "Watercolor-inspired"],
    bestPlacements: ["Forearm", "Shoulder", "Rib", "Back"],
    designIdeas: [
      "Cherry blossom branch",
      "Fine line blossom cluster",
      "Color blossoms with soft shading",
      "Blossoms paired with moon or script",
    ],
    thingsToConsider: [
      "Small petals need spacing so they do not merge visually.",
      "Soft color can look beautiful but needs enough contrast.",
      "Branch direction should follow the placement naturally.",
    ],
    relatedSlugs: [
      "peony-tattoo-meaning",
      "rose-tattoo-meaning",
      "fine-line-tattoos",
      "color-tattoo-fading",
      "forearm-tattoos",
    ],
  }),
  meaningGuide({
    slug: "peony-tattoo-meaning",
    title: "Peony Tattoo Meaning",
    category: "Flowers",
    summary:
      "A peony tattoo commonly symbolizes beauty, abundance, romance, confidence, good fortune, and layered emotional depth.",
    quickAnswer:
      "A peony tattoo is a lush floral choice that feels romantic, elegant, and strong. Its layered petals make it better suited to medium or larger designs.",
    meanings: ["Beauty", "Abundance", "Romance", "Confidence"],
    bestStyles: ["Traditional", "Blackwork", "Fine line", "Color"],
    bestPlacements: ["Forearm", "Thigh", "Shoulder", "Back"],
    designIdeas: [
      "Large peony with layered petals",
      "Blackwork peony bouquet",
      "Peony and snake pairing",
      "Color peony shoulder piece",
    ],
    thingsToConsider: [
      "Peonies need room because the petals overlap.",
      "A very small peony may read as a generic flower.",
      "Bold outlines help floral detail hold up visually.",
    ],
    relatedSlugs: [
      "rose-tattoo-meaning",
      "cherry-blossom-tattoo-meaning",
      "snake-tattoo-meaning",
      "traditional-tattoos",
      "thigh-tattoos",
    ],
  }),
  meaningGuide({
    slug: "spider-tattoo-meaning",
    title: "Spider Tattoo Meaning",
    category: "Dark / Gothic",
    summary:
      "A spider tattoo often represents patience, creativity, strategy, danger, shadow themes, and building something with precision.",
    quickAnswer:
      "A spider tattoo is a sharp symbol for patience, strategy, and darker style. It can feel subtle as a tiny mark or dramatic when paired with webs, skulls, or gothic elements.",
    meanings: ["Patience", "Strategy", "Creativity", "Danger"],
    bestStyles: ["Blackwork", "Fine line", "Traditional", "Realism"],
    bestPlacements: ["Forearm", "Hand", "Neck", "Rib"],
    designIdeas: [
      "Small spider silhouette",
      "Spider with web detail",
      "Traditional spider motif",
      "Fine line spider on the forearm",
    ],
    thingsToConsider: [
      "Thin legs need enough line weight to remain visible.",
      "Hand and neck placements are very visible decisions.",
      "Web detail can crowd the design if it is too small.",
    ],
    relatedSlugs: [
      "scorpion-tattoo-meaning",
      "skull-tattoo-meaning",
      "blackwork-tattoos",
      "hand-tattoos",
      "neck-tattoos",
    ],
  }),
  meaningGuide({
    slug: "scorpion-tattoo-meaning",
    title: "Scorpion Tattoo Meaning",
    category: "Dark / Gothic",
    summary:
      "A scorpion tattoo often symbolizes protection, resilience, intensity, warning, survival, and controlled defensive power.",
    quickAnswer:
      "A scorpion tattoo is a compact symbol of protection and intensity. Its curved tail and claws make it strong for blackwork, small bold designs, and dramatic placements.",
    meanings: ["Protection", "Resilience", "Intensity", "Warning"],
    bestStyles: ["Blackwork", "Traditional", "Fine line", "Geometric"],
    bestPlacements: ["Forearm", "Rib", "Ankle", "Hand"],
    designIdeas: [
      "Blackwork scorpion silhouette",
      "Traditional scorpion with bold claws",
      "Fine line scorpion on the rib",
      "Scorpion with moon or desert-inspired detail",
    ],
    thingsToConsider: [
      "Tiny scorpion legs can blur together, so keep the shape bold.",
      "The tail curve should match the placement.",
      "Highly visible placements make the symbol feel more confrontational.",
    ],
    relatedSlugs: [
      "spider-tattoo-meaning",
      "snake-tattoo-meaning",
      "blackwork-tattoos",
      "rib-tattoos",
      "hand-tattoos",
    ],
  }),
  meaningGuide({
    slug: "compass-tattoo-meaning",
    title: "Compass Tattoo Meaning",
    category: "Symbols",
    summary:
      "A compass tattoo commonly represents direction, purpose, travel, guidance, self-trust, and staying oriented through change.",
    quickAnswer:
      "A compass tattoo is a direction and purpose symbol. It works well when you want a design that feels structured, personal, and easy to connect with travel or life choices.",
    meanings: ["Direction", "Purpose", "Guidance", "Self-trust"],
    bestStyles: ["Geometric", "Fine line", "Traditional", "Blackwork"],
    bestPlacements: ["Forearm", "Chest", "Upper arm", "Calf"],
    designIdeas: [
      "Fine line compass rose",
      "Compass with map-inspired lines",
      "Traditional compass with bold points",
      "Compass paired with star or arrow detail",
    ],
    thingsToConsider: [
      "Compass points need symmetry and spacing.",
      "Small compass designs should keep the center simple.",
      "Lettering around the compass must stay large enough to read.",
    ],
    relatedSlugs: [
      "star-tattoo-meaning",
      "anchor-tattoo-meaning",
      "geometric-tattoos",
      "forearm-tattoos",
      "fine-line-tattoos",
    ],
  }),
  meaningGuide({
    slug: "eye-tattoo-meaning",
    title: "Eye Tattoo Meaning",
    category: "Symbols",
    summary:
      "An eye tattoo often represents awareness, protection, intuition, perception, watchfulness, and seeing beyond the surface.",
    quickAnswer:
      "An eye tattoo is a strong symbol for awareness and protection. It can feel mystical, realistic, geometric, or minimal depending on how much detail surrounds the eye.",
    meanings: ["Awareness", "Protection", "Intuition", "Perception"],
    bestStyles: ["Fine line", "Geometric", "Blackwork", "Realism"],
    bestPlacements: ["Forearm", "Back", "Chest", "Upper arm"],
    designIdeas: [
      "Single fine line eye",
      "Eye inside a geometric frame",
      "Realistic eye with shading",
      "Eye with rays or ornamental detail",
    ],
    thingsToConsider: [
      "Eyes rely on symmetry and small details.",
      "Realistic eyes need more room than a minimal line eye.",
      "Rays and frames can make the symbol feel more spiritual or protective.",
    ],
    relatedSlugs: [
      "compass-tattoo-meaning",
      "moon-tattoo-meaning",
      "geometric-tattoos",
      "realism-tattoos",
      "forearm-tattoos",
    ],
  }),
  meaningGuide({
    slug: "anchor-tattoo-meaning",
    title: "Anchor Tattoo Meaning",
    category: "Symbols",
    summary:
      "An anchor tattoo often symbolizes stability, grounding, loyalty, strength, hope, and staying steady through change.",
    quickAnswer:
      "An anchor tattoo is a classic stability symbol. It can feel nautical, traditional, minimal, or personal when paired with rope, flowers, stars, or short script.",
    meanings: ["Stability", "Grounding", "Loyalty", "Strength"],
    bestStyles: ["Traditional", "Minimalist", "Fine line", "Blackwork"],
    bestPlacements: ["Forearm", "Wrist", "Calf", "Upper arm"],
    designIdeas: [
      "Traditional anchor with rope",
      "Tiny minimal anchor",
      "Anchor with flowers",
      "Anchor and compass pairing",
    ],
    thingsToConsider: [
      "Classic anchor shapes stay readable when the outline is bold.",
      "Rope and script need enough room around the anchor.",
      "Tiny anchors work best without too many extra details.",
    ],
    relatedSlugs: [
      "compass-tattoo-meaning",
      "star-tattoo-meaning",
      "traditional-tattoos",
      "wrist-tattoos",
      "forearm-tattoos",
    ],
  }),
  painGuide({
    slug: "rib-tattoo-pain",
    title: "Rib Tattoo Pain",
    rating: "8/10",
    firstTimer: "Low",
    bestFor: ["Larger designs", "Scripts", "Fine line", "Ornamental"],
    watchOut: ["Long sessions", "Breathing movement", "High sensitivity"],
    alternatives: ["Forearm tattoos", "Thigh tattoos", "Upper arm tattoos"],
    summary:
      "Rib tattoos are usually considered one of the more painful placements because the area is close to bone and moves with breathing.",
    relatedSlugs: [
      "rib-tattoos",
      "forearm-tattoo-pain",
      "fine-line-tattoos",
      "medusa-tattoo-meaning",
    ],
  }),
  painGuide({
    slug: "spine-tattoo-pain",
    title: "Spine Tattoo Pain",
    rating: "8/10",
    firstTimer: "Low",
    bestFor: ["Vertical designs", "Scripts", "Ornamental", "Symbolic pieces"],
    watchOut: ["Center-line sensitivity", "Long vertical work", "Awkward positioning"],
    alternatives: ["Upper back tattoos", "Thigh tattoos", "Forearm tattoos"],
    summary:
      "Spine tattoos are often described as high-pain placements because the design sits near the center line of the back.",
    relatedSlugs: [
      "spine-tattoos",
      "rib-tattoo-pain",
      "dragon-tattoo-meaning",
      "geometric-tattoos",
    ],
  }),
  painGuide({
    slug: "forearm-tattoo-pain",
    title: "Forearm Tattoo Pain",
    rating: "3/10",
    firstTimer: "Yes",
    bestFor: ["First tattoos", "Symbols", "Scripts", "Medium designs"],
    watchOut: ["Inner forearm sensitivity", "Long sessions", "Dense shading"],
    alternatives: ["Outer upper arm tattoos", "Thigh tattoos", "Shoulder tattoos"],
    summary:
      "Forearm tattoos are commonly rated as low to moderate reported pain and are often considered approachable for first tattoos.",
    relatedSlugs: [
      "forearm-tattoos",
      "fine-line-tattoos",
      "snake-tattoo-meaning",
      "rib-tattoo-pain",
    ],
  }),
  painGuide({
    slug: "hand-tattoo-pain",
    title: "Hand Tattoo Pain",
    rating: "7/10",
    firstTimer: "Medium",
    bestFor: ["Bold symbols", "Small statements", "Blackwork", "Lettering"],
    watchOut: ["Thin coverage", "High visibility", "Complex contours"],
    alternatives: ["Forearm tattoos", "Wrist tattoos", "Upper arm tattoos"],
    summary:
      "Hand tattoos are often reported as moderately high pain because the area is thin, visible, and full of small contours.",
    relatedSlugs: [
      "hand-tattoos",
      "hand-tattoo-fading",
      "finger-tattoo-pain",
      "blackwork-tattoos",
    ],
  }),
  painGuide({
    slug: "finger-tattoo-pain",
    title: "Finger Tattoo Pain",
    rating: "7/10",
    firstTimer: "Medium",
    bestFor: ["Tiny symbols", "Initials", "Simple linework", "Minimal marks"],
    watchOut: ["Concentrated feeling", "Tiny design limits", "High fading risk"],
    alternatives: ["Wrist tattoos", "Forearm tattoos", "Ankle tattoos"],
    summary:
      "Finger tattoos can feel surprisingly intense for their size and are usually better for simple, bold designs.",
    relatedSlugs: [
      "finger-tattoos",
      "finger-tattoo-fading",
      "minimalist-tattoos",
      "fine-line-tattoo-aging",
    ],
  }),
  painGuide({
    slug: "thigh-tattoo-pain",
    title: "Thigh Tattoo Pain",
    rating: "4/10",
    firstTimer: "Yes",
    bestFor: ["Large designs", "Florals", "Mythology", "Realism"],
    watchOut: ["Inner thigh sensitivity", "Long sessions", "Large fills"],
    alternatives: ["Forearm tattoos", "Upper arm tattoos", "Shoulder tattoos"],
    summary:
      "Thigh tattoos are commonly described as manageable, especially on the outer thigh, and offer enough space for larger designs.",
    relatedSlugs: [
      "thigh-tattoos",
      "dragon-tattoo-meaning",
      "realism-tattoos",
      "forearm-tattoo-pain",
    ],
  }),
  placementGuide({
    slug: "forearm-tattoos",
    title: "Forearm Tattoos",
    pain: "3/10",
    visibility: "Medium to high",
    aging: "Good",
    firstTimer: "Yes",
    bestFor: ["First tattoos", "Symbols", "Scripts", "Medium designs"],
    bestStyles: ["Fine line", "Blackwork", "Traditional", "Script"],
    designIdeas: ["Snake wrap", "Fine line flower", "Short quote", "Dagger or rose"],
    summary:
      "Forearm tattoos are one of the most practical placements because they are visible, relatively spacious, and usually manageable for first-timers.",
    relatedSlugs: [
      "forearm-tattoo-pain",
      "fine-line-tattoos",
      "snake-tattoo-meaning",
      "medusa-tattoo-meaning",
    ],
    relatedLinks: [
      {
        title: "Small Tattoo Ideas",
        href: "/tattoo-ideas/",
        summary:
          "Simple idea prompts for small symbols, text, and beginner-friendly designs.",
      },
    ],
  }),
  placementGuide({
    slug: "hand-tattoos",
    title: "Hand Tattoos",
    pain: "7/10",
    visibility: "Very high",
    aging: "High fading risk",
    firstTimer: "Not ideal",
    bestFor: ["Bold symbols", "Lettering", "Blackwork accents"],
    bestStyles: ["Blackwork", "Traditional", "Minimal bold linework"],
    designIdeas: ["Bold symbol", "Small lettering", "Ornamental hand piece"],
    summary:
      "Hand tattoos are highly visible and expressive, but they carry more practical tradeoffs than many placements.",
    relatedSlugs: [
      "hand-tattoo-pain",
      "hand-tattoo-fading",
      "finger-tattoos",
      "blackwork-tattoos",
    ],
  }),
  placementGuide({
    slug: "finger-tattoos",
    title: "Finger Tattoos",
    pain: "7/10",
    visibility: "High",
    aging: "High fading risk",
    firstTimer: "Not ideal",
    bestFor: ["Tiny symbols", "Initials", "Simple bands"],
    bestStyles: ["Minimalist", "Bold linework", "Tiny script"],
    designIdeas: ["Tiny star", "Initial", "Simple ring band"],
    summary:
      "Finger tattoos look minimal and personal, but they are risky for long-term readability and work best as very simple designs.",
    relatedSlugs: [
      "finger-tattoo-pain",
      "finger-tattoo-fading",
      "minimalist-tattoos",
      "semicolon-tattoo-meaning",
    ],
  }),
  placementGuide({
    slug: "rib-tattoos",
    title: "Rib Tattoos",
    pain: "8/10",
    visibility: "Low to medium",
    aging: "Good",
    firstTimer: "Low",
    bestFor: ["Scripts", "Fine line", "Ornamental", "Long vertical designs"],
    bestStyles: ["Fine line", "Ornamental", "Blackwork", "Script"],
    designIdeas: ["Quote along the ribs", "Fine line floral", "Medusa profile", "Snake"],
    summary:
      "Rib tattoos are private and visually elegant, but they are commonly reported as one of the more painful placements.",
    relatedSlugs: [
      "rib-tattoo-pain",
      "fine-line-tattoos",
      "medusa-tattoo-meaning",
      "snake-tattoo-meaning",
    ],
  }),
  placementGuide({
    slug: "spine-tattoos",
    title: "Spine Tattoos",
    pain: "8/10",
    visibility: "Low",
    aging: "Good",
    firstTimer: "Low",
    bestFor: ["Vertical symbols", "Scripts", "Ornamental patterns"],
    bestStyles: ["Geometric", "Fine line", "Blackwork", "Ornamental"],
    designIdeas: ["Vertical quote", "Moon phases", "Ornamental line", "Dragon shape"],
    summary:
      "Spine tattoos can look striking and balanced, especially for vertical designs, but reported pain is usually high.",
    relatedSlugs: [
      "spine-tattoo-pain",
      "geometric-tattoos",
      "dragon-tattoo-meaning",
      "fine-line-tattoo-aging",
    ],
  }),
  placementGuide({
    slug: "wrist-tattoos",
    title: "Wrist Tattoos",
    pain: "5/10",
    visibility: "High",
    aging: "Medium",
    firstTimer: "Usually",
    bestFor: ["Small symbols", "Short words", "Minimal designs"],
    bestStyles: ["Minimalist", "Fine line", "Script"],
    designIdeas: ["Semicolon", "Small flower", "Tiny word", "Simple symbol"],
    summary:
      "Wrist tattoos are visible, compact, and popular for meaningful small designs, with moderate reported pain.",
    relatedSlugs: [
      "semicolon-tattoo-meaning",
      "minimalist-tattoos",
      "fine-line-tattoos",
      "finger-tattoo-fading",
    ],
  }),
  placementGuide({
    slug: "thigh-tattoos",
    title: "Thigh Tattoos",
    pain: "4/10",
    visibility: "Low",
    aging: "Good",
    firstTimer: "Yes",
    bestFor: ["Large designs", "Florals", "Realism", "Mythology"],
    bestStyles: ["Realism", "Traditional", "Blackwork", "Fine line"],
    designIdeas: ["Large dragon", "Floral piece", "Realism portrait", "Ornamental frame"],
    summary:
      "Thigh tattoos offer a large canvas with lower day-to-day visibility and commonly manageable reported pain.",
    relatedSlugs: [
      "thigh-tattoo-pain",
      "dragon-tattoo-meaning",
      "realism-tattoos",
      "traditional-tattoos",
    ],
  }),
  placementGuide({
    slug: "neck-tattoos",
    title: "Neck Tattoos",
    pain: "6/10",
    visibility: "Very high",
    aging: "Medium",
    firstTimer: "Low",
    bestFor: ["Bold symbols", "Lettering", "Small graphic marks"],
    bestStyles: ["Blackwork", "Traditional", "Minimal bold linework"],
    designIdeas: ["Small side-neck symbol", "Bold lettering", "Simple ornamental mark"],
    summary:
      "Neck tattoos are high-impact and hard to ignore, so they work best when visibility is part of the decision.",
    relatedSlugs: [
      "blackwork-tattoos",
      "traditional-tattoos",
      "hand-tattoos",
      "tattoo-styles-that-age-well",
    ],
  }),
  styleGuide({
    slug: "fine-line-tattoos",
    title: "Fine Line Tattoos",
    bestFor: "Minimal, delicate, symbolic designs",
    detailLevel: "High",
    durability: "Medium",
    bestPlacements: ["Forearm", "Upper arm", "Ribs", "Shoulder"],
    notIdealFor: ["Fingers", "Palms", "Tiny high-detail designs"],
    pros: ["Delicate look", "Works well for symbols", "Can feel subtle and modern"],
    cons: [
      "Tiny details can soften",
      "Low contrast can reduce readability",
      "Needs careful sizing",
    ],
    summary:
      "Fine line tattoos use thin lines and delicate detail, making them ideal for subtle symbols but less forgiving when the design is too small.",
    relatedSlugs: [
      "fine-line-tattoo-aging",
      "finger-tattoo-fading",
      "forearm-tattoos",
      "minimalist-tattoos",
    ],
  }),
  styleGuide({
    slug: "blackwork-tattoos",
    title: "Blackwork Tattoos",
    bestFor: "Bold graphic designs and high contrast",
    detailLevel: "Medium",
    durability: "High",
    bestPlacements: ["Forearm", "Upper arm", "Leg", "Back"],
    notIdealFor: ["Tiny crowded designs", "Very soft delicate concepts"],
    pros: ["Strong contrast", "Readable from a distance", "Works across many placements"],
    cons: ["Can feel visually heavy", "Large fills require commitment", "Less soft than fine line"],
    summary:
      "Blackwork tattoos rely on bold dark shapes and contrast, making them one of the more readable style choices over time.",
    relatedSlugs: [
      "blackwork-tattoo-aging",
      "snake-tattoo-meaning",
      "skull-tattoo-meaning",
      "tattoo-styles-that-age-well",
    ],
  }),
  styleGuide({
    slug: "traditional-tattoos",
    title: "Traditional Tattoos",
    bestFor: "Classic motifs, bold outlines, and readable color",
    detailLevel: "Medium",
    durability: "High",
    bestPlacements: ["Forearm", "Calf", "Upper arm", "Chest"],
    notIdealFor: ["Extremely tiny designs", "Very soft minimal concepts"],
    pros: ["Bold outlines", "Strong readability", "Timeless motifs"],
    cons: ["Distinct classic look", "Less subtle", "Color choices matter"],
    summary:
      "Traditional tattoos use bold outlines and simplified shapes, which often makes them clear and readable.",
    relatedSlugs: [
      "rose-tattoo-meaning",
      "dagger-tattoo-meaning",
      "tattoo-styles-that-age-well",
      "color-tattoo-fading",
    ],
  }),
  styleGuide({
    slug: "minimalist-tattoos",
    title: "Minimalist Tattoos",
    bestFor: "Small symbols, clean shapes, and quiet designs",
    detailLevel: "Low to medium",
    durability: "Medium",
    bestPlacements: ["Forearm", "Wrist", "Ankle", "Shoulder"],
    notIdealFor: ["Very tiny detailed symbols", "High-friction placements"],
    pros: ["Simple and versatile", "Easy to place", "Good for symbolic designs"],
    cons: ["Too-small designs can lose clarity", "Low contrast can feel faint", "Limited detail"],
    summary:
      "Minimalist tattoos focus on simple lines and clean symbols, making them approachable when the design is not overly tiny.",
    relatedSlugs: [
      "semicolon-tattoo-meaning",
      "fine-line-tattoos",
      "wrist-tattoos",
      "finger-tattoo-fading",
    ],
  }),
  styleGuide({
    slug: "realism-tattoos",
    title: "Realism Tattoos",
    bestFor: "Portrait-like detail, animals, and dramatic shading",
    detailLevel: "Very high",
    durability: "Medium",
    bestPlacements: ["Upper arm", "Thigh", "Back", "Chest"],
    notIdealFor: ["Tiny designs", "Narrow placements", "Low-space symbols"],
    pros: ["High visual impact", "Strong for portraits and animals", "Can look dimensional"],
    cons: ["Needs size", "Detail can be demanding", "Best with enough space"],
    summary:
      "Realism tattoos aim for lifelike detail and shading, so they usually need more space than simple symbolic designs.",
    relatedSlugs: [
      "thigh-tattoos",
      "dragon-tattoo-meaning",
      "medusa-tattoo-meaning",
      "tattoo-styles-that-age-well",
    ],
  }),
  styleGuide({
    slug: "geometric-tattoos",
    title: "Geometric Tattoos",
    bestFor: "Symmetry, pattern, spiritual symbols, and clean structure",
    detailLevel: "Medium to high",
    durability: "Medium to high",
    bestPlacements: ["Forearm", "Back", "Chest", "Spine"],
    notIdealFor: ["Highly curved tiny areas", "Crowded micro detail"],
    pros: ["Balanced look", "Works well with symbols", "Can scale from small to large"],
    cons: ["Symmetry matters", "Tiny line spacing can blur visually", "Placement alignment is important"],
    summary:
      "Geometric tattoos use symmetry and repeated shapes, making them strong for structured designs with enough spacing.",
    relatedSlugs: [
      "lotus-tattoo-meaning",
      "moth-tattoo-meaning",
      "spine-tattoos",
      "fine-line-tattoo-aging",
    ],
  }),
  durabilityGuide({
    slug: "fine-line-tattoo-aging",
    title: "Fine Line Tattoo Aging",
    risk: "Medium",
    mainRisk: "Lines may soften or blur visually over time.",
    betterPlacements: ["Forearm", "Upper arm", "Shoulder", "Thigh"],
    riskierPlacements: ["Fingers", "Hands", "Feet"],
    designChoice: "Slightly larger designs with enough spacing",
    summary:
      "Fine line tattoos can age well when they are not too tiny, have enough spacing, and sit on placements that preserve visual detail better.",
    relatedSlugs: [
      "fine-line-tattoos",
      "finger-tattoo-fading",
      "forearm-tattoos",
      "minimalist-tattoos",
    ],
  }),
  durabilityGuide({
    slug: "finger-tattoo-fading",
    title: "Finger Tattoo Fading",
    risk: "High",
    mainRisk: "Tiny details and constant friction can reduce readability.",
    betterPlacements: ["Forearm", "Wrist", "Upper arm", "Shoulder"],
    riskierPlacements: ["Finger sides", "Palms", "Knuckles"],
    designChoice: "Simple bold marks with minimal detail",
    summary:
      "Finger tattoos have a high visual fading risk compared with many placements, so simple bold symbols usually work better than delicate detail.",
    relatedSlugs: [
      "finger-tattoos",
      "finger-tattoo-pain",
      "fine-line-tattoos",
      "minimalist-tattoos",
    ],
  }),
  durabilityGuide({
    slug: "hand-tattoo-fading",
    title: "Hand Tattoo Fading",
    risk: "High",
    mainRisk: "High-friction placement can make detail harder to keep visually clear.",
    betterPlacements: ["Forearm", "Upper arm", "Shoulder", "Calf"],
    riskierPlacements: ["Palm", "Finger sides", "Knuckles"],
    designChoice: "Bold shapes with clear spacing and limited micro detail",
    summary:
      "Hand tattoos are highly visible but less predictable for long-term readability than placements with more stable surfaces.",
    relatedSlugs: [
      "hand-tattoos",
      "hand-tattoo-pain",
      "blackwork-tattoos",
      "tattoo-styles-that-age-well",
    ],
  }),
  durabilityGuide({
    slug: "tattoo-styles-that-age-well",
    title: "Tattoo Styles That Age Well",
    risk: "Varies by style",
    mainRisk: "Low contrast, tiny details, and crowded spacing can reduce readability.",
    betterPlacements: ["Forearm", "Upper arm", "Back", "Thigh"],
    riskierPlacements: ["Fingers", "Hands", "Feet"],
    designChoice: "Bold outlines, readable shapes, and enough negative space",
    summary:
      "Tattoo styles that age well usually share the same traits: readable shapes, strong contrast, and enough room for the design to breathe.",
    relatedSlugs: [
      "blackwork-tattoos",
      "traditional-tattoos",
      "fine-line-tattoo-aging",
      "color-tattoo-fading",
    ],
  }),
  durabilityGuide({
    slug: "blackwork-tattoo-aging",
    title: "Blackwork Tattoo Aging",
    risk: "Low to medium",
    mainRisk: "Very dense fills or tiny negative spaces can become less crisp.",
    betterPlacements: ["Forearm", "Upper arm", "Leg", "Back"],
    riskierPlacements: ["Fingers", "Palms", "Very small areas"],
    designChoice: "Bold shapes with clean negative space",
    summary:
      "Blackwork tattoos often stay visually readable because they rely on strong contrast, but spacing still matters.",
    relatedSlugs: [
      "blackwork-tattoos",
      "tattoo-styles-that-age-well",
      "hand-tattoo-fading",
      "skull-tattoo-meaning",
    ],
  }),
  durabilityGuide({
    slug: "color-tattoo-fading",
    title: "Color Tattoo Fading",
    risk: "Medium to high",
    mainRisk: "Low contrast colors can lose visual punch faster than bold dark shapes.",
    betterPlacements: ["Upper arm", "Thigh", "Back", "Shoulder"],
    riskierPlacements: ["Hands", "Fingers", "Feet"],
    designChoice: "Higher contrast palettes and readable shapes",
    summary:
      "Color tattoos can remain readable when the palette has enough contrast and the design is not dependent on tiny low-contrast details.",
    relatedSlugs: [
      "traditional-tattoos",
      "rose-tattoo-meaning",
      "butterfly-tattoo-meaning",
      "tattoo-styles-that-age-well",
    ],
  }),
];

export const guideBySlug = new Map(guides.map((guide) => [guide.slug, guide]));

export const hubHeroImages: Record<HubKey, string> = {
  meanings: "/images/tattoo-meanings-hero.jpg",
  pain: "/images/tattoo-pain-chart-hero-photo.jpg",
  placement: "/images/tattoo-placement-hero-photo.jpg",
  styles: "/images/tattoo-styles-hero-photo.jpg",
  durability: "/images/tattoo-durability-hero.jpg",
};

export const tattooIdeasHeroImage = "/images/tattoo-ideas-hero-photo.jpg";

export function getGuidesByHub(hubKey: HubKey) {
  return guides.filter((guide) => guide.hubKey === hubKey);
}

export function getGuideBySlug(slug: string) {
  return guideBySlug.get(slug);
}

export function getGuidePath(guide: Guide) {
  return guidePath(guide.hubKey, guide.slug);
}

const guideImageOverrides: Partial<Record<Guide["slug"], string>> = {
  "wolf-tattoo-meaning": "/images/guides/wolf-tattoo-meaning-photo.jpg",
  "lion-tattoo-meaning": "/images/guides/lion-tattoo-meaning-photo.jpg",
  "eagle-tattoo-meaning": "/images/guides/eagle-tattoo-meaning-photo.jpg",
  "phoenix-tattoo-meaning": "/images/guides/phoenix-tattoo-meaning-photo.jpg",
  "owl-tattoo-meaning": "/images/guides/owl-tattoo-meaning-photo.jpg",
  "forearm-tattoo-pain": "/images/guides/forearm-tattoo-pain-photo.jpg",
  "finger-tattoo-pain": "/images/guides/finger-tattoo-pain-photo.jpg",
  "hand-tattoo-pain": "/images/guides/hand-tattoo-pain-photo.jpg",
  "rib-tattoo-pain": "/images/guides/rib-tattoo-pain-photo.jpg",
  "spine-tattoo-pain": "/images/guides/spine-tattoo-pain-photo.jpg",
  "thigh-tattoo-pain": "/images/guides/thigh-tattoo-pain-photo.jpg",
};

export function getGuideImagePath(guide: Pick<Guide, "slug">) {
  return guideImageOverrides[guide.slug] ?? `/images/guides/${guide.slug}.jpg`;
}

export function getHubHeroImagePath(hubKey: HubKey) {
  return hubHeroImages[hubKey];
}

export function getHubSearchQueries(hubKey: HubKey) {
  const queries: Record<HubKey, string[]> = {
    meanings: [
      "What do popular tattoos mean?",
      "Tattoo symbols and meanings",
      "Meaningful tattoo ideas by symbol",
    ],
    pain: [
      "How painful are tattoos by placement?",
      "Least painful tattoo spots",
      "Most painful tattoo spots",
    ],
    placement: [
      "Where should you get a tattoo?",
      "Best tattoo placements for beginners",
      "Tattoo placement pain and visibility",
    ],
    styles: [
      "Which tattoo style should you choose?",
      "Tattoo styles that age well",
      "Fine line vs blackwork vs traditional tattoos",
    ],
    durability: [
      "Do tattoos age well?",
      "Which tattoos fade fastest?",
      "Tattoo styles and placements that hold up",
    ],
  };

  return queries[hubKey];
}

export function getGuideSearchQueries(guide: Guide) {
  if (guide.hubKey === "meanings") {
    const subject = meaningSubject(guide.title);

    return [
      `What does ${articleFor(subject)} ${subject} mean?`,
      `${guide.title} symbolism`,
      `${guide.title} ideas`,
    ];
  }

  if (guide.hubKey === "pain") {
    const subject = painSubject(guide.title);

    return [
      `How painful are ${subject}?`,
      `${guide.title} rating`,
      `Less painful alternatives to ${subject}`,
    ];
  }

  if (guide.hubKey === "placement") {
    const area = placementArea(guide.title).toLowerCase();

    return [
      `Are ${area} tattoos a good idea?`,
      `${guide.title} pain and visibility`,
      `${guide.title} ideas`,
    ];
  }

  if (guide.hubKey === "styles") {
    return [
      `Are ${guide.title.toLowerCase()} a good idea?`,
      `${guide.title} pros and cons`,
      `Do ${guide.title.toLowerCase()} age well?`,
    ];
  }

  const subject = durabilitySubject(guide.title);

  return [
    durabilitySeoQuestion(guide.title, subject),
    `${guide.title} fading risk`,
    `${guide.title} better placements`,
  ];
}

export function getHubKeywords(hubKey: HubKey) {
  const hub = hubs[hubKey];

  return [...new Set([hub.title, hub.h1, ...hub.chips, ...getHubSearchQueries(hubKey)])];
}

export function getGuideKeywords(guide: Guide) {
  return [
    ...new Set([
      guide.title,
      guide.category,
      ...guide.tags,
      ...getGuideSearchQueries(guide),
    ]),
  ];
}

export function getRelatedGuides(guide: Guide): RelatedLink[] {
  const fromSlugs = guide.relatedSlugs
    .map((slug) => guideBySlug.get(slug))
    .filter((related): related is Guide => Boolean(related))
    .map((related) => ({
      title: related.title,
      href: getGuidePath(related),
      summary: related.summary,
    }));

  return [...fromSlugs, ...(guide.relatedLinks ?? [])];
}

export function getRelatedGuideObjects(guide: Guide) {
  return guide.relatedSlugs
    .map((slug) => guideBySlug.get(slug))
    .filter((related): related is Guide => Boolean(related));
}

export function getComparableGuides(guide: Guide) {
  const related = getRelatedGuideObjects(guide);
  const relatedSlugs = new Set(related.map((item) => item.slug));
  const sameHub = getGuidesByHub(guide.hubKey).filter(
    (item) => item.slug !== guide.slug && !relatedSlugs.has(item.slug),
  );

  return [...related, ...sameHub].slice(0, 6);
}

export function getDecisionProfile(guide: Guide): DecisionProfile {
  const pain =
    snapshotValue(guide, ["reported pain", "pain"]) ??
    (guide.hubKey === "pain" ? guide.tags[0] : "Placement-dependent");
  const visibility =
    snapshotValue(guide, ["visibility"]) ??
    (guide.hubKey === "placement" ? "Placement-specific" : "Placement-dependent");
  const durability =
    snapshotValue(guide, ["durability", "aging", "aging risk"]) ??
    snapshotValue(guide, ["best design choice"]) ??
    (guide.hubKey === "durability" ? guide.tags[0] : "Style-dependent");
  const firstTimer =
    snapshotValue(guide, ["first-timer friendly"]) ??
    (guide.hubKey === "meanings" ? "Usually" : "Depends");
  const bestPlacements =
    snapshotValue(guide, ["best placements", "better placements"]) ??
    (guide.hubKey === "placement" ? guide.title : undefined) ??
    "Match the size and privacy level";
  const bestStyles =
    snapshotValue(guide, ["best styles"]) ??
    snapshotValue(guide, ["best for", "best design choice"]) ??
    guide.tags.slice(0, 2).join(", ");

  return {
    pain,
    visibility,
    durability,
    firstTimer,
    bestPlacements,
    bestStyles,
    betterAlternatives: getBetterAlternatives(guide),
    scoreBreakdown: [
      {
        label: "Pain",
        value: pain,
        note: "Lower is easier for most first sessions.",
        percent: scorePercent("pain", pain),
      },
      {
        label: "Visibility",
        value: visibility,
        note: "Higher visibility means it is harder to ignore or cover.",
        percent: scorePercent("visibility", visibility),
      },
      {
        label: "Durability",
        value: durability,
        note: "Readable contrast, spacing, and placement improve this score.",
        percent: scorePercent("durability", durability),
      },
      {
        label: "First-timer fit",
        value: firstTimer,
        note: "A practical signal for first tattoo planning.",
        percent: scorePercent("firstTimer", firstTimer),
      },
    ],
  };
}

export function toDecisionGuideSummary(guide: Guide): DecisionGuideSummary {
  return {
    title: guide.title,
    href: getGuidePath(guide),
    category: guide.category,
    summary: guide.summary,
    profile: getDecisionProfile(guide),
  };
}

function snapshotValue(guide: Guide, labels: string[]) {
  const normalizedLabels = labels.map(normalizeLabel);
  const item = guide.snapshot.find((entry) =>
    normalizedLabels.some((label) => normalizeLabel(entry.label).includes(label)),
  );

  return item?.value;
}

function normalizeLabel(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function getBetterAlternatives(guide: Guide) {
  const sections = guide.sections.filter((section) =>
    /alternative|better|best placements for durability/i.test(section.heading),
  );

  return sections
    .flatMap((section) => section.bullets ?? section.body ?? [])
    .slice(0, 4);
}

function scorePercent(kind: "pain" | "visibility" | "durability" | "firstTimer", value: string) {
  const numeric = value.match(/(\d+(?:\.\d+)?)\s*\/\s*10/);
  if (numeric) {
    return clampPercent(Number(numeric[1]) * 10);
  }

  const text = value.toLowerCase();

  if (kind === "firstTimer") {
    if (/yes/.test(text)) return 92;
    if (/usually/.test(text)) return 76;
    if (/medium|depends/.test(text)) return 58;
    if (/low|not ideal/.test(text)) return 28;
  }

  if (kind === "durability") {
    if (/high fading|high risk/.test(text)) return 34;
    if (/medium to high/.test(text)) return 46;
    if (/medium/.test(text)) return 58;
    if (/good|high|bold|readable/.test(text)) return 82;
    if (/low/.test(text)) return 70;
  }

  if (/very high/.test(text)) return 92;
  if (/high/.test(text)) return 80;
  if (/medium to high/.test(text)) return 72;
  if (/moderate|medium/.test(text)) return 56;
  if (/low to medium/.test(text)) return 42;
  if (/low/.test(text)) return 28;
  if (/good|yes/.test(text)) return 80;

  return 55;
}

function clampPercent(value: number) {
  return Math.max(12, Math.min(96, Math.round(value)));
}

export const popularGuides = [
  "medusa-tattoo-meaning",
  "semicolon-tattoo-meaning",
  "rib-tattoo-pain",
  "fine-line-tattoos",
  "finger-tattoo-fading",
]
  .map((slug) => guideBySlug.get(slug))
  .filter((guide): guide is Guide => Boolean(guide));

export const ideaLinks: RelatedLink[] = [
  {
    title: "Small Symbol Tattoos",
    href: "/tattoo-ideas/#small-symbols",
    summary: "Compact symbols that work best when kept simple and readable.",
  },
  {
    title: "Forearm Tattoo Ideas",
    href: "/tattoo-placement/forearm-tattoos/",
    summary:
      "A practical placement for first tattoos, symbols, scripts, and medium designs.",
  },
  {
    title: "Fine Line Tattoo Ideas",
    href: "/tattoo-styles/fine-line-tattoos/",
    summary:
      "Delicate style ideas with notes on placement and long-term readability.",
  },
  {
    title: "Meaningful Tattoo Ideas",
    href: "/tattoo-meanings/",
    summary: "Browse symbolism-first guides before choosing a design direction.",
  },
];

export const allStaticPaths = [
  "/",
  "/tattoo-ideas/",
  ...Object.values(hubs).map((hub) => hub.path),
  ...guides.map(getGuidePath),
];
