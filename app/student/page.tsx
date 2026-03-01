'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { EnrolledCourses } from '@/components/dashboard/EnrolledCourses'
import { TestHistory } from '@/components/dashboard/TestHistory'
import { BandScoreChart } from '@/components/dashboard/BandScoreChart'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'
import { GraduationCap, TrendingUp, Target, Award } from 'lucide-react'
import { storage } from '@/lib/utils/localStorage'

export default function StudentDashboard() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading || !user) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  const enrollments = storage.getEnrollments().filter((e) => e.userId === user.id)
  const testResults = storage.getTestResults().filter((r) => r.userId === user.id)

  const averageBand =
    testResults.length > 0
      ? (testResults.reduce((sum, r) => sum + (r.bandScore.overall || 0), 0) / testResults.length).toFixed(1)
      : '0.0'

  const highestBand = testResults.length > 0
    ? Math.max(...testResults.map((r) => r.bandScore.overall || 0)).toFixed(1)
    : '0.0'

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Welcome back, {user.name}!</h1>
            <p className="text-xl text-muted-foreground">
              Track your IELTS preparation progress
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <GraduationCap className="h-4 w-4" />
                  Enrolled Courses
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{enrollments.length}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Tests Taken
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{testResults.length}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Average Band
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{averageBand}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  Highest Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">{highestBand}</div>
              </CardContent>
            </Card>
          </div>

          {/* Band Score Progress */}
          {testResults.length > 0 && (
            <div className="mb-8">
              <BandScoreChart testResults={testResults} />
            </div>
          )}

          {/* Enrolled Courses */}
          <div className="mb-8">
            <EnrolledCourses enrollments={enrollments} />
          </div>

          {/* Test History */}
          <div>
            <TestHistory testResults={testResults} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
