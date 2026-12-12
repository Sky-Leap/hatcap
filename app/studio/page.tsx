import { notFound } from 'next/navigation'
import { AqrosStudio } from '@/components/aqros-studio'
import { StudioPageContent } from '@/components/studio-page-content'
import { cms } from '@/lib/cms'

export const metadata = {
  title: 'About Us | HATCAP® Studio',
  description: 'Meet HATCAP®, the independent creative studio bringing strategy, design, and intelligent tools together.',
}

export default async function StudioPage() {
  const studio = await cms.getEntry('studio', 'overview')
  if (!studio) notFound()
  return <AqrosStudio><StudioPageContent content={studio.data} /></AqrosStudio>
}
