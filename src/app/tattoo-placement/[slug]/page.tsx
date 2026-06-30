import { notFound } from "next/navigation";
import { GuideDetailPage, guideMetadata } from "@/components/page-templates";
import { getGuideBySlug, getGuidesByHub } from "@/data/guides";

export const dynamicParams = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getGuidesByHub("placement").map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide || guide.hubKey !== "placement") {
    return {};
  }

  return guideMetadata(guide);
}

export default async function TattooPlacementDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide || guide.hubKey !== "placement") {
    notFound();
  }

  return <GuideDetailPage guide={guide} />;
}
