import { notFound } from 'next/navigation'
import { AqrosStudio } from '@/components/aqros-studio'
import { getProjects } from '@/lib/cms'

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }))
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const projects = await getProjects()
  if (!projects.some((project) => project.slug === slug)) notFound()
  return <AqrosStudio projects={projects} />
}
