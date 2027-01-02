import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import './reveal.css'
import './lines.css'
import './scroll.css'
import { DemoChat } from '@/components/DemoChat'
import DemoNotice from './DemoNotice'
import { Navbar } from '@/components/navbar'
import { MobileActionBar } from '@/components/mobile-action-bar'
import { SITE_URL, BASE_PATH } from '@/lib/company'
import SampleBar, { SAMPLE_BAR_JS } from '@/components/sample-bar'
import ThankYou from '@/components/ThankYou'

const archivo = localFont({
  src: [
    { path: './fonts/archivo.woff2', weight: '100 900', style: 'normal' },
  ],
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
  variable: '--font-archivo',
  display: 'swap',
  adjustFontFallback: 'Arial',
})

const shoulders = localFont({
  src: [
    { path: './fonts/big-shoulders-display.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-shoulders',
  display: 'swap',
  adjustFontFallback: 'Arial',
})

const TITLE = 'Peak Roofing Co | Quarry Flat, CA Roofing Contractor Since 1987'
const DESCRIPTION =
  'Roofer serving Quarry Flat and Tamarack County since 1987. Roof replacement, storm damage repair, free drone inspections, and photo reports for insurance claims. 24/7 storm line.'

export const viewport: Viewport = {
  themeColor: '#04140E',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['Quarry Flat CA roofer', 'roofing contractor', 'roof replacement', 'storm damage repair', 'hail damage', 'roof inspection'],
  formatDetection: { telephone: false },
  alternates: { canonical: '/' },
  // Fictional business: keep it out of search (see DemoNotice).
  robots: { index: false, follow: false },
  icons: {
    icon: `${BASE_PATH}/favicon.svg`,
    apple: `${BASE_PATH}/apple-icon.png`,
  },
  openGraph: {
    type: 'website',
    siteName: 'Peak Roofing Co',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-default.jpg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${shoulders.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SAMPLE_BAR_JS }} />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-gold-500 focus:text-forest-950 focus:font-bold focus:px-4 focus:py-2 focus:rounded-lg"
        >
          Skip to main content
        </a>
        <SampleBar />
        <Navbar />
        <main id="main-content">{children}</main>
        <DemoNotice />
        <MobileActionBar />
        <ThankYou />
        <DemoChat
          site="peak-roofing"
          name="Peak Roofing"
          note="AI assistant for a fictional roofer. It can make mistakes, and it cannot book a visit."
          greeting="Hi. Tell me what your roof is doing, or ask about prices, warranties and timing."
          starters={['Water is coming through my ceiling', 'What would a new roof cost?', 'Did that hail hurt my shingles?']}
          base={BASE_PATH}
          pages={{
            '/services': 'the Services page',
            '/services/roof-replacement': 'the Roof replacement page',
            '/services/storm-damage': 'the Storm damage page',
            '/services/insurance-claims': 'the Insurance claims page',
            '/services/financing': 'the Financing page',
            '/service-areas': 'the Service areas page',
            '/gallery': 'the Gallery',
            '/faq': 'the FAQ page',
          }}
          theme={{
            '--chat-main': '#07261B',
            '--chat-on-main': '#FFFFFF',
            '--chat-paper': '#FFFFFF',
            '--chat-card': '#E3EFF3',
            '--chat-ink': '#04140E',
            '--chat-line': 'rgb(4 20 14 / 0.2)',
            '--chat-radius': '6px',
            '--chat-font': 'var(--font-archivo), system-ui, sans-serif',
            '--chat-head-font': 'var(--font-archivo), system-ui, sans-serif',
          }}
        />
      </body>
    </html>
  )
}
