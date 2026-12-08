import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AqrosStudio } from "@/components/aqros-studio";
import { ReadingDetail } from "@/components/reading-pages";
import { cms } from "@/lib/cms";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await cms.getEntries("poems")).filter((entry) => entry.data.status === "published").map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = await cms.getEntry("poems", (await params).slug);
  if (!entry || entry.data.status !== "published") return {};
  return { title: `${entry.data.title} | HatCap Poems`, description: entry.data.description };
}

export default async function PoemPage({ params }: Props) {
  const entry = await cms.getEntry("poems", (await params).slug);
  if (!entry || entry.data.status !== "published") notFound();
  return <AqrosStudio><div className="reading-publication"><ReadingDetail entry={{ slug: entry.slug, ...entry.data }} backHref="/poems" backLabel="All poems" kind="poem" body={entry.body} /></div></AqrosStudio>;
}
