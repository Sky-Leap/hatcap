import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import './reading.css'
import { ProjectStarter } from '@/components/project-starter'
import { ChromeBustCanvas } from '@/components/chrome-bust-canvas'

export const metadata: Metadata = {
  title: 'HatCap® Studio — AI-Driven Design Intelligence Lab',
  description: 'HatCap Studio is an independent design intelligence lab shaping brands, digital products, and experiences with AI and human vision.',
  generator: 'YASIR M.',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f4ef' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a1a' },
  ],
}

const themeScript = `(function(){var match=document.cookie.match(/(?:^|; )arqos-theme=(light|dark)(?:;|$)/);var dark=match?match[1]==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',dark)})()`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="font-sans antialiased">
        <ChromeBustCanvas />
        {children}
        <ProjectStarter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
