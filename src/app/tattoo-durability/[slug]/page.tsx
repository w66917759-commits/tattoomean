import { notFound } from "next/navigation";
import { GuideDetailPage, guideMetadata } from "@/components/page-templates";
import { getGuideBySlug, getGuidesByHub } from "@/data/guides";

export const dynamicParams = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getGuidesByHub("durability").map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide || guide.hubKey !== "durability") {
    return {};
  }

  return guideMetadata(guide);
}

export default async function TattooDurabilityDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide || guide.hubKey !== "durability") {
    notFound();
  }

  return <GuideDetailPage guide={guide} />;
}
