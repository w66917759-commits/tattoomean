import type { MetadataRoute } from "next";
import {
  allStaticPaths,
  getGuideImagePath,
  getGuidePath,
  getHubHeroImagePath,
  guides,
  hubs,
  tattooIdeasHeroImage,
} from "@/data/guides";
import { legalPaths } from "@/data/legal-pages";
import { absoluteUrl, siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...allStaticPaths, ...legalPaths].map((path) => {
    const images = getImages(path);

    return {
      url: absoluteUrl(path),
      lastModified: siteConfig.lastModified,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: getPriority(path),
      ...(images.length
        ? { images: images.map((image) => absoluteUrl(image)) }
        : {}),
    };
  });
}

function getPriority(path: string) {
  if (path === "/") {
    return 1;
  }

  if (legalPaths.includes(path)) {
    return 0.35;
  }

  return path.split("/").filter(Boolean).length === 1 ? 0.8 : 0.65;
}

function getImages(path: string) {
  if (path === "/") {
    return [getHubHeroImagePath("meanings")];
  }

  if (path === "/tattoo-ideas/") {
    return [tattooIdeasHeroImage];
  }

  const hub = Object.values(hubs).find((item) => item.path === path);

  if (hub) {
    return [getHubHeroImagePath(hub.key)];
  }

  const guide = guides.find((item) => getGuidePath(item) === path);

  if (guide) {
    return [getGuideImagePath(guide)];
  }

  return [];
}
