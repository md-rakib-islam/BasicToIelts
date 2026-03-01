'use client'

export const dynamic = 'force-dynamic'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CourseDetail } from '@/components/courses/CourseDetail'
import { EnrollModal } from '@/components/courses/EnrollModal'
import { courses } from '@/lib/mock-data/courses'
import { useAuth } from '@/hooks/useAuth'
import { useEnrollment } from '@/hooks/useEnrollment'

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const [showEnrollModal, setShowEnrollModal] = useState(false)
  const course = courses.find((c) => c.id === params.id)
  const { isAuthenticated } = useAuth()
  const { checkEnrollment } = useEnrollment()
  const router = useRouter()

  if (!course) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
            <p className="text-muted-foreground">The course you're looking for doesn't exist.</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const isEnrolled = checkEnrollment(course.id)

  const handleEnrollClick = () => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }
    setShowEnrollModal(true)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <CourseDetail
          course={course}
          isEnrolled={isEnrolled}
          onEnrollClick={handleEnrollClick}
        />
      </main>
      <Footer />

      <EnrollModal
        course={course}
        open={showEnrollModal}
        onOpenChange={setShowEnrollModal}
      />
    </div>
  )
}
