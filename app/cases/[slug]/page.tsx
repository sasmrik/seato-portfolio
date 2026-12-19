import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASES, getCaseBySlug } from "@/data/cases";
import { CaseDetailView } from "@/components/pages/CaseDetailView";

export function generateStaticParams() {
  return CASES.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) {
    return { title: "Case not found" };
  }
  return {
    title: `${item.brand.ru} (${item.domain})`,
    description: `${item.niche.ru}. ${item.tagline.ru}`,
  };
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = CASES.findIndex((c) => c.slug === slug);
  if (index === -1) {
    notFound();
  }
  const item = CASES[index];
  const nextItem = CASES[(index + 1) % CASES.length];

  return <CaseDetailView item={item} nextItem={nextItem} />;
}
