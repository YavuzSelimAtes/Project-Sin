import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next' // Kırmızılık npm install sonrası gidecek
import { ThemeProvider } from "@/components/theme-provider"
import { Topbar } from "@/components/topbar"
import './globals.css'

export const metadata: Metadata = {
  title: 'İyi Fİnans',
  description: 'İyi Fİnans tasarruf finansmanı hesaplama aracı.',
  generator: 'İyi Fİnans',
  icons: {
    icon: '/icon.ico',
    shortcut: '/icon.ico',
    apple: '/icon.ico',
  },
  openGraph: {
    title: 'İyi Fİnans',
    description: 'Evini arabanı alırken iyisini iste!',
    url: 'https://arabasahibiyapar.com',
    siteName: 'İyi Fİnans',
    images: [
      {
        url: '/iyifinans-logo1.png',
        width: 1200,
        height: 630,
        alt: 'İyi Fİnans Logo',
      },
    ],
    locale: 'tr_TR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'İyi Fİnans',
    description: 'Evini arabanı alırken iyisini iste!',
    images: ['/iyifinans-logo1.png'],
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