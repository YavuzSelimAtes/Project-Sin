import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next' // Kırmızılık npm install sonrası gidecek
import { ThemeProvider } from "@/components/theme-provider"
import { Topbar } from "@/components/topbar"
import './globals.css'

export const metadata: Metadata = {
  title: 'Sinpas YTS',
  description: 'Sinpaş YTS tasarruf finansmanı hesaplama aracı.',
  generator: 'Sinpaş YTS',
  icons: {
    icon: '/icon.ico',
    shortcut: '/icon.ico',
    apple: '/icon.ico',
  },
  openGraph: {
    title: 'Sinpas YTS',
    description: 'Kim evi ya da arabası olsun istemez ki?',
    url: 'https://arabasahibiyapar.com',
    siteName: 'Sinpaş YTS',
    images: [
      {
        url: '/sinpas-logo1.png', 
        width: 1200,
        height: 630,
        alt: 'Sinpaş YTS Logo',
      },
    ],
    locale: 'tr_TR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sinpaş YTS',
    description: 'Kim evi ya da arabası olsun istemez ki?',
    images: ['/sinpas-logo1.png'], 
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr" suppressHydrationWarning> 
      {/* DİKKAT: Bütün overflow kodlarını sildik, kaydırma artık bozulmayacak! */}
      <body>
        <ThemeProvider>
          
          <main className="flex-1 w-full flex flex-col">
            {children}
          </main>
          
          {/* Vercel Analytics buraya eklenmeli ki ziyaretçi sayılarını ölçebilsin */}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}