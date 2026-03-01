import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Basic to IELTS - Achieve Your Target Band Score',
  description: 'Complete IELTS preparation with mock tests, courses, essay bank, and AI writing checker. Achieve Band 7.0+ with our comprehensive platform.',
  keywords: ['IELTS', 'IELTS preparation', 'IELTS mock test', 'IELTS courses', 'Band 7', 'Band 8', 'Basic to IELTS'],
  authors: [{ name: 'Basic to IELTS' }],
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Basic to IELTS - IELTS Preparation Platform',
    description: 'Complete IELTS preparation with mock tests, courses, and expert guidance',
    type: 'website',
    images: ['/logo.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Basic to IELTS - IELTS Preparation Platform',
    description: 'Complete IELTS preparation with mock tests, courses, and expert guidance',
    images: ['/logo.png'],
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  )
}
