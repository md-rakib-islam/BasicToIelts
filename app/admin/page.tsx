'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { BookOpen, FileText, ClipboardList, Users, Plus, TrendingUp } from 'lucide-react'
import { storage } from '@/lib/utils/localStorage'
import { courses } from '@/lib/mock-data/courses'
import { allEssays } from '@/lib/mock-data/essays'
import { mockTests } from '@/lib/mock-data/mock-tests'

export default function AdminDashboard() {
  const { user, isAdmin, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAdmin) {
      router.push('/')
    }
  }, [isAdmin, isLoading, router])

  if (isLoading || !user || !isAdmin) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  const allEnrollments = storage.getEnrollments()
  const allResults = storage.getTestResults()
  const totalStudents = new Set(allEnrollments.map(e => e.userId)).size

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-xl text-muted-foreground">
              Manage courses, essays, and mock tests
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Total Students
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{totalStudents}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {allEnrollments.length} enrollments
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Courses
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{courses.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Active courses</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Essays
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{allEssays.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Model essays</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <ClipboardList className="h-4 w-4" />
                  Tests Taken
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{allResults.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Mock tests completed</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Manage Courses
                </CardTitle>
                <CardDescription>
                  Add, edit, or remove IELTS courses
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Create new courses and manage existing content
                </p>
                <Button className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Course (Demo)
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Manage Essays
                </CardTitle>
                <CardDescription>
                  Add model essays to the essay bank
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Upload high-scoring essay examples
                </p>
                <Button className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Essay (Demo)
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-primary" />
                  Manage Tests
                </CardTitle>
                <CardDescription>
                  Create and edit mock test questions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Build comprehensive practice tests
                </p>
                <Button className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Test (Demo)
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Test Results</CardTitle>
              <CardDescription>Latest student performance</CardDescription>
            </CardHeader>
            <CardContent>
              {allResults.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No test results yet
                </div>
              ) : (
                <div className="space-y-3">
                  {allResults.slice(-5).reverse().map((result) => {
                    const test = mockTests.find(t => t.id === result.testId)
                    return (
                      <div
                        key={result.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div>
                          <div className="font-medium">{test?.title || 'Unknown Test'}</div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(result.completedAt).toLocaleString()}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-primary">
                            {result.bandScore.overall?.toFixed(1) || 'N/A'}
                          </div>
                          <div className="text-xs text-muted-foreground">Band Score</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Demo Notice */}
          <Card className="mt-8 border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-900/10">
            <CardHeader>
              <CardTitle className="text-amber-900 dark:text-amber-100">
                Demo Admin Panel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-amber-800 dark:text-amber-200">
                This is a demonstration admin panel. In a production environment, you would have
                full CRUD functionality for courses, essays, and tests. All data currently comes
                from mock data files and localStorage.
              </p>
              <div className="mt-4">
                <p className="text-sm font-semibold text-amber-900 dark:text-amber-100 mb-2">
                  To extend this platform:
                </p>
                <ul className="text-sm text-amber-800 dark:text-amber-200 space-y-1 list-disc list-inside">
                  <li>Add API routes in Next.js for backend operations</li>
                  <li>Connect to a database (PostgreSQL, MongoDB, etc.)</li>
                  <li>Implement real authentication with JWT or OAuth</li>
                  <li>Add file upload for course videos and materials</li>
                  <li>Integrate payment gateways for enrollments</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
