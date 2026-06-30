import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { legalPageBySlug } from "@/data/legal-pages";
import { absoluteUrl, siteConfig } from "@/lib/site";

const page = legalPageBySlug.get("contact")!;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  alternates: {
    canonical: page.path,
  },
  openGraph: {
    title: page.metaTitle,
    description: page.metaDescription,
    url: absoluteUrl(page.path),
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function ContactPage() {
  return <LegalPage page={page} />;
}
