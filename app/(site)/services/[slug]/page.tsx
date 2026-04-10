import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentDetailPage } from "@/components/content-detail-page";
import { getServiceBody } from "@/lib/content/services-body";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getServiceBody(slug);
  if (!c) return { title: "Service — Dr Ganesh" };
  return {
    title: `${c.title} — Dr Ganesh`,
    description: c.excerpt,
  };
}

export default async function ConditionPage({ params }: Props) {
  const { slug } = await params;
  const c = getServiceBody(slug);
  if (!c) notFound();

  return <ContentDetailPage item={c} backHref="/services" backLabel="Back to services" />;
}

