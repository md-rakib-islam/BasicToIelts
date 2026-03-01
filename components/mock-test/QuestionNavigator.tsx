'use client'

import { Question, TestAnswer } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2 } from 'lucide-react'

interface QuestionNavigatorProps {
  questions: Question[]
  answers: TestAnswer[]
  currentQuestion: number
  onQuestionSelect: (index: number) => void
}

export function QuestionNavigator({
  questions,
  answers,
  currentQuestion,
  onQuestionSelect
}: QuestionNavigatorProps) {
  const isAnswered = (questionId: string) => {
    return answers.some(a => a.questionId === questionId)
  }

  const answeredCount = questions.filter(q => isAnswered(q.id)).length

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Questions</CardTitle>
          <Badge variant="secondary">
            {answeredCount}/{questions.length}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-5 gap-2">
          {questions.map((question, index) => {
            const answered = isAnswered(question.id)
            const isCurrent = index === currentQuestion

            return (
              <button
                key={question.id}
                onClick={() => onQuestionSelect(index)}
                className={`
                  relative h-10 rounded-md font-semibold transition-all
                  ${isCurrent
                    ? 'bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2'
                    : answered
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                    : 'bg-muted hover:bg-muted/80'
                  }
                `}
              >
                {index + 1}
                {answered && !isCurrent && (
                  <CheckCircle2 className="absolute -top-1 -right-1 h-4 w-4 text-green-600" />
                )}
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
