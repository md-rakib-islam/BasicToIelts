import { TestAnswer, Question } from '@/types'

export function calculateBandScore(
  answers: TestAnswer[],
  questions: Question[],
  testType: 'listening' | 'reading' | 'writing' | 'speaking'
): number {
  if (testType === 'writing' || testType === 'speaking') {
    // For writing and speaking, return random score (demo)
    return Math.round((Math.random() * 3 + 5.5) * 2) / 2 // Random between 5.5 and 8.5
  }

  // For listening and reading, calculate based on correct answers
  let correctCount = 0

  answers.forEach((answer) => {
    const question = questions.find((q) => q.id === answer.questionId)
    if (!question) return

    if (Array.isArray(question.correctAnswer)) {
      // Multiple correct answers
      if (Array.isArray(answer.answer)) {
        const isCorrect = answer.answer.every((ans) =>
          question.correctAnswer?.includes(ans)
        )
        if (isCorrect) correctCount++
      }
    } else {
      // Single correct answer
      const normalizedAnswer = String(answer.answer).toLowerCase().trim()
      const normalizedCorrect = String(question.correctAnswer).toLowerCase().trim()

      if (normalizedAnswer === normalizedCorrect) {
        correctCount++
      }
    }
  })

  // Convert correct answers to band score
  const totalQuestions = questions.length
  const percentage = (correctCount / totalQuestions) * 100

  // IELTS band score conversion (approximate)
  if (percentage >= 90) return 9.0
  if (percentage >= 80) return 8.0
  if (percentage >= 70) return 7.0
  if (percentage >= 60) return 6.0
  if (percentage >= 50) return 5.0
  if (percentage >= 40) return 4.5
  return 4.0
}

export function calculateOverallBand(scores: {
  listening?: number
  reading?: number
  writing?: number
  speaking?: number
}): number {
  const validScores = Object.values(scores).filter((s) => s !== undefined) as number[]
  if (validScores.length === 0) return 0

  const average = validScores.reduce((sum, score) => sum + score, 0) / validScores.length

  // Round to nearest 0.5
  return Math.round(average * 2) / 2
}

export function getBandDescription(band: number): string {
  if (band >= 8.5) return 'Expert User'
  if (band >= 7.5) return 'Very Good User'
  if (band >= 6.5) return 'Good User'
  if (band >= 5.5) return 'Modest User'
  if (band >= 4.5) return 'Limited User'
  return 'Extremely Limited User'
}
