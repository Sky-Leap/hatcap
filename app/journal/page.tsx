import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { AqrosStudio } from '@/components/aqros-studio'
import { cms } from '@/lib/cms'
import { PageEditorial } from '@/components/page-editorial'

export default async function JournalPage() {
  const entries = (await cms.getEntries('journal')).filter((entry) => entry.data.status === 'published').sort((a, b) => b.data.date.localeCompare(a.data.date))
  return <AqrosStudio editorial={<PageEditorial slug="journal" />}><section className="page-hero journal-hero"><span className="eyebrow">THE JOURNAL / IDEAS IN PROGRESS</span><h1>Notes from<br /><span className="serif-italic">the in-between.</span></h1><p>Observations, experiments, and things worth thinking about. Written as we go.</p></section><section className="section-pad journal-page"><div className="section-kicker"><span>RECENT THINKING</span><span>{String(entries.length).padStart(2, '0')} STORIES</span></div><div className="journal-cards">{entries.map((entry, i) => <article className="journal-card" key={entry.slug}><Link href={`/journal/${entry.slug}`} className="journal-card-link">{entry.data.image && <div className="journal-card-image warm-light-frame"><img src={entry.data.image} alt={entry.data.imageAlt || ''} loading={i > 1 ? 'lazy' : 'eager'} /><span><ArrowUpRight size={20} /></span></div>}<div className="journal-card-info"><span className="eyebrow">{entry.data.category} / {entry.data.date}</span><h2>{entry.data.title}</h2><p>{entry.data.description}</p><span className="text-link">Read the note <ArrowUpRight size={16} /></span></div></Link></article>)}</div></section></AqrosStudio>
}
