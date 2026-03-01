import { Hero } from '@/components/home/Hero'
import { Features } from '@/components/home/Features'
import { HowItWorks } from '@/components/home/HowItWorks'
import { CourseHighlights } from '@/components/home/CourseHighlights'
import { Stats } from '@/components/home/Stats'
import { SuccessStories } from '@/components/home/SuccessStories'
import { Testimonials } from '@/components/home/Testimonials'
import { CTA } from '@/components/home/CTA'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <CourseHighlights />
        <SuccessStories />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
