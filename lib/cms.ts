import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export async function getProjects() {
  const entries = await cms.getEntries('projects')
  return entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({ slug: entry.slug, ...entry.data }))
}

export async function getFilms() {
  const entries = await cms.getEntries('films')
  return entries
    .filter((entry) => entry.data.status === 'published')
    .map((entry) => ({ slug: entry.slug, ...entry.data }))
}
