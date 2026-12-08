import { notFound } from "next/navigation";
import { AqrosFilmPage } from "@/components/aqros-film-page";
import { AqrosStudio } from "@/components/aqros-studio";
import { cms } from "@/lib/cms";

export async function generateStaticParams() {
  const films = await cms.getEntries("films");
  return films
    .filter((film) => film.data.status === "published")
    .map((film) => ({ slug: film.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const film = await cms.getEntry("films", slug);
  return {
    title: film ? `${film.data.title} | HatCap Studio` : "Studio Film | HatCap Studio",
    description: film?.data.description,
  };
}

export default async function FilmPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const film = await cms.getEntry("films", slug);
  if (!film || film.data.status !== "published") notFound();
  return <AqrosStudio><AqrosFilmPage film={film.data} /></AqrosStudio>;
}
