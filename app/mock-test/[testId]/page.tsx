'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { mockTests } from '@/lib/mock-data/mock-tests'
import { useTestStore } from '@/store/testStore'
import { useAuth } from '@/hooks/useAuth'
import { useTestTimer } from '@/hooks/useTestTimer'
import { LockdownBrowser } from '@/components/mock-test/LockdownBrowser'
import { TestTimer } from '@/components/mock-test/TestTimer'
import { QuestionNavigator } from '@/components/mock-test/QuestionNavigator'
import { ReadingTest } from '@/components/mock-test/ReadingTest'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { calculateBandScore, calculateOverallBand } from '@/lib/utils/band-calculator'
import { TestAnswer } from '@/types'
import { ChevronLeft, ChevronRight, Send } from 'lucide-react'
import { toast } from 'sonner'

export default function TestInterfacePage({ params }: { params: { testId: string } }) {
  const router = useRouter()
  const test = mockTests.find((t) => t.id === params.testId)
  const { user } = useAuth()
  const { startTest, saveAnswer, submitTest, answers, violations } = useTestStore()
  const { isExpired } = useTestTimer()
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }

    if (test) {
      startTest(test.id, test.totalDuration)
    }
  }, [test, user])

  useEffect(() => {
    if (isExpired && !isSubmitting) {
      handleSubmit()
    }
  }, [isExpired])

  if (!test || !user) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  const currentSection = test.sections[currentSectionIndex]
  const currentQuestion = currentSection.questions[currentQuestionIndex]
  const currentAnswer = answers.find((a) => a.questionId === currentQuestion.id)

  const handleAnswerChange = (answer: string | string[]) => {
    const testAnswer: TestAnswer = {
      questionId: currentQuestion.id,
      answer
    }
    saveAnswer(testAnswer)
    toast.success('Answer saved', { duration: 1000 })
  }

  const handleNext = () => {
    if (currentQuestionIndex < currentSection.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else if (currentSectionIndex < test.sections.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1)
      setCurrentQuestionIndex(0)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    } else if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1)
      setCurrentQuestionIndex(test.sections[currentSectionIndex - 1].questions.length - 1)
    }
  }

  const handleSubmit = async () => {
    if (isSubmitting) return

    setIsSubmitting(true)

    // Calculate scores for each section
    const scores: any = {}
    const bandScores: any = {}

    test.sections.forEach((section) => {
      const sectionAnswers = answers.filter((a) =>
        section.questions.some((q) => q.id === a.questionId)
      )
      const band = calculateBandScore(sectionAnswers, section.questions, section.type)

      scores[section.type] = (sectionAnswers.length / section.questions.length) * 100
      bandScores[section.type] = band
    })

    const overallBand = calculateOverallBand(bandScores)

    const result = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      testId: test.id,
      answers,
      score: scores,
      bandScore: { ...bandScores, overall: overallBand },
      completedAt: new Date().toISOString(),
      duration: test.totalDuration,
      violations: violations.length
    }

    submitTest(result)

    toast.success('Test submitted successfully!')
    router.push(`/mock-test/result/${result.id}`)
  }

  const handleAutoSubmit = () => {
    toast.error('Maximum violations reached. Auto-submitting test...')
    setTimeout(() => handleSubmit(), 2000)
  }

  const isFirstQuestion = currentSectionIndex === 0 && currentQuestionIndex === 0
  const isLastQuestion =
    currentSectionIndex === test.sections.length - 1 &&
    currentQuestionIndex === currentSection.questions.length - 1

  return (
    <LockdownBrowser testId={test.id} onAutoSubmit={handleAutoSubmit}>
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold mb-2">{test.title}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Section: {currentSection.name}</span>
              <span>•</span>
              <span>
                Question {currentQuestionIndex + 1} of {currentSection.questions.length}
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              <ReadingTest
                passage={currentSection.passage}
                question={currentQuestion}
                answer={currentAnswer}
                onAnswerChange={handleAnswerChange}
              />

              {/* Navigation */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <Button
                      variant="outline"
                      onClick={handlePrevious}
                      disabled={isFirstQuestion}
                    >
                      <ChevronLeft className="h-4 w-4 mr-2" />
                      Previous
                    </Button>

                    {isLastQuestion ? (
                      <Button onClick={handleSubmit} disabled={isSubmitting}>
                        <Send className="h-4 w-4 mr-2" />
                        {isSubmitting ? 'Submitting...' : 'Submit Test'}
                      </Button>
                    ) : (
                      <Button onClick={handleNext}>
                        Next
                        <ChevronRight className="h-4 w-4 ml-2" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-4">
              <TestTimer />
              <QuestionNavigator
                questions={currentSection.questions}
                answers={answers}
                currentQuestion={currentQuestionIndex}
                onQuestionSelect={setCurrentQuestionIndex}
              />
            </div>
          </div>
        </div>
      </div>
    </LockdownBrowser>
  )
}
