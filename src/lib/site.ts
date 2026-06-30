export const siteConfig = {
  name: "Tattoo Decision Guide",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattoomean.com",
  copyrightYear: 2026,
  lastModified: "2026-06-30",
  description:
    "Compare tattoo ideas, meanings, pain levels, placements, styles, and aging risk before choosing a design.",
};

export function absoluteUrl(path: string) {
  return new URL(path, siteConfig.url).toString();
}
