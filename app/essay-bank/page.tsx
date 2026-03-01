'use client'

import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { EssayCard } from '@/components/essay-bank/EssayCard'
import { EssayFilter } from '@/components/essay-bank/EssayFilter'
import { allEssays } from '@/lib/mock-data/essays'
import { EssayFilter as FilterType } from '@/types'

export default function EssayBankPage() {
  const [filters, setFilters] = useState<FilterType>({})

  const filteredEssays = allEssays.filter((essay) => {
    if (filters.topic && essay.topic !== filters.topic) return false
    if (filters.bandScore && essay.bandScore !== filters.bandScore) return false
    if (filters.type && essay.type !== filters.type) return false
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      return (
        essay.title.toLowerCase().includes(searchLower) ||
        essay.question.toLowerCase().includes(searchLower)
      )
    }
    return true
  })

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">IELTS Essay Bank</h1>
            <p className="text-xl text-muted-foreground">
              Browse {allEssays.length} model essays with band scores from 7.0 to 9.0
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Filter Sidebar */}
            <div className="lg:col-span-1">
              <EssayFilter filters={filters} onFiltersChange={setFilters} />
            </div>

            {/* Essays Grid */}
            <div className="lg:col-span-3">
              <div className="mb-4">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredEssays.length} of {allEssays.length} essays
                </p>
              </div>

              {filteredEssays.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-lg text-muted-foreground">
                    No essays found matching your filters
                  </p>
                </div>
              ) : (
                <div className="grid gap-6">
                  {filteredEssays.map((essay) => (
                    <EssayCard key={essay.id} essay={essay} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
