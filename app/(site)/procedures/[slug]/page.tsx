import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentDetailPage } from "@/components/content-detail-page";
import { getProcedureBody } from "@/lib/content/procedures-body";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProcedureBody(slug);
  if (!p) return { title: "Procedure — Dr Ganesh" };
  return {
    title: `${p.title} — Dr Ganesh`,
    description: p.excerpt,
  };
}

export default async function ProcedurePage({ params }: Props) {
  const { slug } = await params;
  const p = getProcedureBody(slug);
  if (!p) notFound();

  return <ContentDetailPage item={p} backHref="/procedures" backLabel="Back to procedures" />;
}

