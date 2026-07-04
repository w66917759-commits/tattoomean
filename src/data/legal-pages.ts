export type LegalPageSlug =
  | "about"
  | "contact"
  | "privacy-policy"
  | "terms-of-use";

export type LegalSection = {
  heading: string;
  body?: string[];
  bullets?: string[];
};

export type LegalPage = {
  slug: LegalPageSlug;
  path: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
};

export const legalPages: LegalPage[] = [
  {
    slug: "about",
    path: "/about",
    title: "About Tattoo Decision Guide",
    shortTitle: "About",
    eyebrow: "Editorial context",
    metaTitle: "About Tattoo Decision Guide",
    metaDescription:
      "Learn what Tattoo Decision Guide covers, how to use the site, and what its tattoo planning content is designed to do.",
    summary:
      "Tattoo Decision Guide is an independent planning resource for people comparing tattoo meanings, pain, placement, style, and long-term readability before booking an appointment.",
    updated: "July 2026",
    sections: [
      {
        heading: "What this site does",
        body: [
          "We organize tattoo planning topics into practical decision guides. The site is built for early research: comparing symbolism, likely pain, placement visibility, style durability, and common tradeoffs.",
          "The goal is to make the first conversation with a tattoo artist more focused, not to replace that conversation.",
        ],
      },
      {
        heading: "How to use the guides",
        bullets: [
          "Start with the meaning or design direction you care about.",
          "Compare pain, placement, visibility, and aging before choosing size.",
          "Bring your shortlist to a licensed tattoo artist for professional feedback.",
          "Treat pain and durability ratings as general planning signals, not guarantees.",
        ],
      },
      {
        heading: "What we do not do",
        body: [
          "We do not provide medical advice, aftercare diagnosis, tattoo removal advice, or personalized safety recommendations. For medical concerns, allergies, skin conditions, infections, or healing issues, contact a qualified health professional.",
        ],
      },
      {
        heading: "Editorial standards",
        body: [
          "Guides are written as independent planning resources — not as licensed tattoo artist or medical advice. Pain, visibility, and durability ratings are editorial estimates based on commonly reported placement comparisons and general design tradeoffs.",
          "We do not claim expert review by tattoo practitioners unless a page explicitly says otherwise. Reference images are editorial or stock-style visuals for planning context, not photos of specific client tattoos unless noted.",
        ],
        bullets: [
          "Corrections: email hello@tattoomean.com with the page URL.",
          "Use guides to narrow choices, then confirm size, placement, and style with a licensed artist.",
          "Treat pain and aging notes as planning signals, not guarantees.",
        ],
      },
    ],
  },
  {
    slug: "contact",
    path: "/contact",
    title: "Contact Tattoo Decision Guide",
    shortTitle: "Contact",
    eyebrow: "Reader support",
    metaTitle: "Contact Tattoo Decision Guide",
    metaDescription:
      "Contact Tattoo Decision Guide for editorial corrections, content questions, partnership notes, or site feedback.",
    summary:
      "Use this page for editorial corrections, content questions, site feedback, and general inquiries related to Tattoo Decision Guide.",
    updated: "July 2026",
    sections: [
      {
        heading: "Contact email",
        body: [
          "For site feedback, corrections, or general inquiries, email hello@tattoomean.com.",
          "Please include the page URL and a short description when reporting a correction so the issue can be reviewed quickly.",
        ],
      },
      {
        heading: "What to include",
        bullets: [
          "The exact guide or page URL involved.",
          "A concise explanation of the question or correction.",
          "Relevant source context if you are suggesting an editorial change.",
          "Whether your message is about content, technical issues, or partnerships.",
        ],
      },
      {
        heading: "Scope of responses",
        body: [
          "We cannot provide personal tattoo, medical, legal, or aftercare advice by email. For tattoo-specific decisions, speak with a licensed artist. For health concerns, speak with a qualified medical professional.",
        ],
      },
    ],
  },
  {
    slug: "privacy-policy",
    path: "/privacy-policy",
    title: "Privacy Policy",
    shortTitle: "Privacy",
    eyebrow: "Data notice",
    metaTitle: "Privacy Policy",
    metaDescription:
      "Read the Tattoo Decision Guide privacy policy, including information about analytics, cookies, third-party links, and contact requests.",
    summary:
      "This policy explains what basic information may be collected when people visit Tattoo Decision Guide and how that information is used to operate and improve the site.",
    updated: "July 2026",
    sections: [
      {
        heading: "Information we may collect",
        body: [
          "When you browse the site, standard technical information may be processed, such as pages viewed, device type, browser type, approximate location, referring pages, and interaction data.",
          "If you contact us by email, we may receive the information you choose to include in that message, such as your email address, name, page URL, and feedback.",
        ],
      },
      {
        heading: "How information is used",
        bullets: [
          "To operate, maintain, and improve the website.",
          "To understand which guides are useful to readers.",
          "To respond to messages, corrections, or support requests.",
          "To protect the site from spam, abuse, or technical problems.",
        ],
      },
      {
        heading: "Cookies, analytics, and third parties",
        body: [
          "The site may use cookies or privacy-conscious analytics tools to understand aggregate usage. Third-party services may process technical data according to their own privacy policies.",
          "Tattoo Decision Guide may link to external websites. We are not responsible for the privacy practices or content of external sites.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "You can adjust browser settings to block or delete cookies. You can also contact hello@tattoomean.com with privacy-related questions about information you have directly sent to us.",
        ],
      },
    ],
  },
  {
    slug: "terms-of-use",
    path: "/terms-of-use",
    title: "Terms of Use",
    shortTitle: "Terms",
    eyebrow: "Use guidelines",
    metaTitle: "Terms of Use",
    metaDescription:
      "Review the Tattoo Decision Guide terms of use, content limitations, external link policy, and professional advice disclaimer.",
    summary:
      "These terms explain how Tattoo Decision Guide content may be used and clarify the limits of general tattoo planning information on the site.",
    updated: "July 2026",
    sections: [
      {
        heading: "Use of site content",
        body: [
          "Tattoo Decision Guide is provided for general informational and planning purposes. You may read and share links to the guides for personal, non-commercial use.",
          "Do not copy, scrape, republish, or resell substantial parts of the site without permission.",
        ],
      },
      {
        heading: "No professional advice",
        body: [
          "The content does not replace advice from a licensed tattoo artist, medical professional, legal professional, or other qualified expert.",
          "Pain, fading, healing, placement, and durability can vary by person, artist, design, skin, equipment, and aftercare. Always consult a qualified professional before making a final decision.",
        ],
      },
      {
        heading: "External links and availability",
        bullets: [
          "External links may be provided for convenience or context.",
          "We do not control external websites and are not responsible for their content.",
          "The site may change, remove, or update content at any time.",
          "We do not guarantee that every guide will be complete, current, or error-free.",
        ],
      },
      {
        heading: "Contact about these terms",
        body: ["Questions about these terms can be sent to hello@tattoomean.com."],
      },
    ],
  },
];

export const legalPageBySlug = new Map(
  legalPages.map((page) => [page.slug, page]),
);

export const legalPaths = legalPages.map((page) => page.path);
