export type QuestionType =
  | 'multiple-choice'
  | 'true-false-not-given'
  | 'matching'
  | 'fill-in-blank'
  | 'short-answer'
  | 'essay'

export interface Question {
  id: string
  type: QuestionType
  question: string
  options?: string[]
  correctAnswer?: string | string[]
  points: number
  order: number
}

export interface TestSection {
  id: string
  name: string
  type: 'listening' | 'reading' | 'writing' | 'speaking'
  duration: number // in minutes
  instructions: string
  questions: Question[]
  passage?: string // for reading
  audioUrl?: string // for listening
  tasks?: WritingTask[] // for writing
}

export interface WritingTask {
  id: string
  taskNumber: 1 | 2
  title: string
  description: string
  instructions: string
  minimumWords: number
  imageUrl?: string
}

export interface MockTest {
  id: string
  title: string
  description: string
  type: 'full' | 'listening' | 'reading' | 'writing' | 'speaking'
  sections: TestSection[]
  totalDuration: number
  difficulty: 'Easy' | 'Medium' | 'Hard'
  createdAt: string
}

export interface TestAnswer {
  questionId: string
  answer: string | string[]
  timeSpent?: number
}

export interface TestResult {
  id: string
  userId: string
  testId: string
  answers: TestAnswer[]
  score: {
    listening?: number
    reading?: number
    writing?: number
    speaking?: number
    overall: number
  }
  bandScore: {
    listening?: number
    reading?: number
    writing?: number
    speaking?: number
    overall: number
  }
  completedAt: string
  duration: number
  violations: number
}

export interface TestViolation {
  id: string
  testId: string
  type: 'tab-switch' | 'fullscreen-exit' | 'right-click' | 'copy-paste' | 'keyboard-shortcut'
  timestamp: string
}
