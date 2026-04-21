import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next' // Kırmızılık npm install sonrası gidecek
import { ThemeProvider } from "@/components/theme-provider"
import { Topbar } from "@/components/topbar"
import './globals.css'

export const metadata: Metadata = {
  title: 'İyi Finans',
  description: 'İyi finans tasarruf finansmanı hesaplama aracı.',
  generator: 'İyi Finans',
  icons: {
    icon: '/icon.ico',
    shortcut: '/icon.ico',
    apple: '/icon.ico',
  },
  openGraph: {
    title: 'İyi Finans',
    description: 'Evini arabanı alırken iyisini iste!', 
    url: 'https://evsahibiyapar.com', 
    siteName: 'İyi Finans',
    images: [
      {
        url: '/iyifinans-logo1.png', 
        width: 1200,
        height: 630,
        alt: 'İyi Finans',
      },
    ],
    locale: 'tr_TR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'İyi Finans',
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