import { AqrosStudio } from "@/components/aqros-studio";
import { cms, getFilms, getProjects } from "@/lib/cms";
import { PageEditorial } from "@/components/page-editorial";

export default async function Page() {
  const [projects, entries, films] = await Promise.all([
    getProjects(),
    cms.getEntries("journal"),
    getFilms(),
  ]);
  const journal = entries
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => b.data.date.localeCompare(a.data.date))
    .map((entry) => ({
      slug: entry.slug,
      title: entry.data.title,
      description: entry.data.description,
    }));
  return (
    <AqrosStudio
      projects={projects}
      journal={journal}
      films={films}
      editorial={<PageEditorial slug="home" />}
    />
  );
}
