import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AqrosStudio } from "@/components/aqros-studio";
import { ReadingDetail } from "@/components/reading-pages";
import { cms } from "@/lib/cms";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await cms.getEntries("novels")).filter((entry) => entry.data.status === "published").map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = await cms.getEntry("novels", (await params).slug);
  if (!entry || entry.data.status !== "published") return {};
  return { title: `${entry.data.title} | HatCap Novels`, description: entry.data.description };
}

export default async function NovelPage({ params }: Props) {
  const entry = await cms.getEntry("novels", (await params).slug);
  if (!entry || entry.data.status !== "published") notFound();
  return <AqrosStudio><div className="reading-publication"><ReadingDetail entry={{ slug: entry.slug, ...entry.data }} backHref="/novels" backLabel="All novels" kind="novel" body={entry.body} /></div></AqrosStudio>;
}
