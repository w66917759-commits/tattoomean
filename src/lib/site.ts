export const siteConfig = {
  name: "Tattoo Decision Guide",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattoomean.com",
  copyrightYear: 2026,
  lastModified: "2026-07-03",
  description:
    "Compare tattoo ideas, meanings, pain levels, placements, styles, and aging risk before choosing a design.",
};

export function canonicalPath(path: string) {
  if (path === "/") {
    return path;
  }

  return path.replace(/\/+$/, "");
}

export function absoluteUrl(path: string) {
  return new URL(canonicalPath(path), siteConfig.url).toString();
}
