'use client'

import { Question, TestAnswer } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

interface ReadingTestProps {
  passage?: string
  question: Question
  answer?: TestAnswer
  onAnswerChange: (answer: string | string[]) => void
}

export function ReadingTest({ passage, question, answer, onAnswerChange }: ReadingTestProps) {
  return (
    <div className="space-y-6">
      {/* Passage */}
      {passage && (
        <Card>
          <CardHeader>
            <CardTitle>Reading Passage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none dark:prose-invert">
              {passage.split('\n\n').map((paragraph, index) => (
                <p key={index} className="mb-4 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            Question {question.order}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-base">{question.question}</p>

            {/* Multiple Choice */}
            {question.type === 'multiple-choice' && question.options && (
              <div className="space-y-2">
                {question.options.map((option, index) => (
                  <label
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg border cursor-pointer hover:bg-accent transition-colors"
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={option}
                      checked={answer?.answer === option}
                      onChange={(e) => onAnswerChange(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            )}

            {/* True/False/Not Given */}
            {question.type === 'true-false-not-given' && (
              <div className="space-y-2">
                {['True', 'False', 'Not Given'].map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-3 p-3 rounded-lg border cursor-pointer hover:bg-accent transition-colors"
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={option}
                      checked={answer?.answer === option}
                      onChange={(e) => onAnswerChange(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            )}

            {/* Fill in Blank / Short Answer */}
            {(question.type === 'fill-in-blank' || question.type === 'short-answer') && (
              <div>
                <Label htmlFor={question.id}>Your Answer:</Label>
                <Input
                  id={question.id}
                  type="text"
                  placeholder="Type your answer..."
                  value={(answer?.answer as string) || ''}
                  onChange={(e) => onAnswerChange(e.target.value)}
                  className="mt-2"
                />
              </div>
            )}

            {/* Essay */}
            {question.type === 'essay' && (
              <div>
                <Label htmlFor={question.id}>Your Answer:</Label>
                <Textarea
                  id={question.id}
                  placeholder="Type your essay here..."
                  value={(answer?.answer as string) || ''}
                  onChange={(e) => onAnswerChange(e.target.value)}
                  className="mt-2 min-h-[300px]"
                />
                <div className="text-sm text-muted-foreground mt-2">
                  Word count: {((answer?.answer as string) || '').split(/\s+/).filter(Boolean).length}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
