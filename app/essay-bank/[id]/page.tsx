'use client'

export const dynamic = 'force-dynamic'

import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { EssayDetail } from '@/components/essay-bank/EssayDetail'
import { allEssays } from '@/lib/mock-data/essays'

export default function EssayDetailPage({ params }: { params: { id: string } }) {
  const essay = allEssays.find((e) => e.id === params.id)

  if (!essay) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Essay Not Found</h1>
            <p className="text-muted-foreground">
              The essay you're looking for doesn't exist.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <EssayDetail essay={essay} />
      </main>
      <Footer />
    </div>
  )
}
