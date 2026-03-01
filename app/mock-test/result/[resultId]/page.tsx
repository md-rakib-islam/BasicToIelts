'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { storage } from '@/lib/utils/localStorage'
import { mockTests } from '@/lib/mock-data/mock-tests'
import { getBandDescription } from '@/lib/utils/band-calculator'
import { Trophy, Target, Clock, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react'

export default function TestResultPage({ params }: { params: { resultId: string } }) {
  const [result, setResult] = useState<any>(null)
  const [test, setTest] = useState<any>(null)

  useEffect(() => {
    const results = storage.getTestResults()
    const found = results.find((r) => r.id === params.resultId)
    if (found) {
      setResult(found)
      const testData = mockTests.find((t) => t.id === found.testId)
      setTest(testData)
    }
  }, [params.resultId])

  if (!result || !test) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Result Not Found</h1>
            <p className="text-muted-foreground">The test result you're looking for doesn't exist.</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const overallBand = result.bandScore.overall || 0
  const bandDescription = getBandDescription(overallBand)

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <Trophy className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-2">Test Complete!</h1>
            <p className="text-xl text-muted-foreground">{test.title}</p>
          </div>

          {/* Overall Score */}
          <Card className="mb-8 border-2 border-primary">
            <CardHeader className="text-center">
              <CardTitle>Overall Band Score</CardTitle>
              <CardDescription>{bandDescription}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-8xl font-bold text-primary mb-4">{overallBand}</div>
                <Progress value={(overallBand / 9) * 100} className="h-3" />
              </div>
            </CardContent>
          </Card>

          {/* Individual Scores */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {Object.entries(result.bandScore).map(([key, score]: [string, any]) => {
              if (key === 'overall') return null

              return (
                <Card key={key}>
                  <CardHeader>
                    <CardTitle className="capitalize flex items-center gap-2">
                      <Target className="h-5 w-5 text-primary" />
                      {key}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-3xl font-bold text-primary">{score}</span>
                      <Badge variant="secondary">{getBandDescription(score)}</Badge>
                    </div>
                    <Progress value={(score / 9) * 100} className="h-2" />
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Test Details */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Test Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <div className="text-sm text-muted-foreground">Duration</div>
                    <div className="font-semibold">{result.duration} minutes</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="text-sm text-muted-foreground">Answers</div>
                    <div className="font-semibold">{result.answers.length} submitted</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  {result.violations > 0 ? (
                    <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                  )}
                  <div>
                    <div className="text-sm text-muted-foreground">Violations</div>
                    <div className="font-semibold">
                      {result.violations}{' '}
                      {result.violations === 0 && (
                        <span className="text-sm text-green-600">(Perfect!)</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Analysis */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Performance Analysis</CardTitle>
              <CardDescription>What this score means for you</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overallBand >= 7.0 ? (
                  <div className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-900/10 rounded-lg">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-semibold text-green-900 dark:text-green-100 mb-1">
                        Excellent Performance!
                      </div>
                      <p className="text-sm text-green-800 dark:text-green-200">
                        Your score is suitable for most universities and immigration programs.
                        Keep practicing to maintain this level.
                      </p>
                    </div>
                  </div>
                ) : overallBand >= 6.0 ? (
                  <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/10 rounded-lg">
                    <Target className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                        Good Progress!
                      </div>
                      <p className="text-sm text-blue-800 dark:text-blue-200">
                        You're on the right track. Focus on improving your weaker areas to reach Band 7.0+.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-3 p-4 bg-orange-50 dark:bg-orange-900/10 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-semibold text-orange-900 dark:text-orange-100 mb-1">
                        Keep Practicing!
                      </div>
                      <p className="text-sm text-orange-800 dark:text-orange-200">
                        Consider taking more practice tests and reviewing course materials to improve your score.
                      </p>
                    </div>
                  </div>
                )}

                {/* Recommendations */}
                <div className="pt-4 border-t">
                  <h4 className="font-semibold mb-3">Recommended Next Steps:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span>Review your answers and identify patterns in your mistakes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span>Practice more in your weakest section</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span>Take another mock test to track improvement</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span>Review model essays in our Essay Bank</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/mock-test">
              <Button size="lg">Take Another Test</Button>
            </Link>
            <Link href="/courses">
              <Button size="lg" variant="outline">
                Browse Courses
              </Button>
            </Link>
            <Link href="/student">
              <Button size="lg" variant="outline">
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
