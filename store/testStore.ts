import { create } from 'zustand'
import { TestAnswer, TestResult, TestViolation } from '@/types'
import { storage } from '@/lib/utils/localStorage'

interface TestStore {
  currentTestId: string | null
  answers: TestAnswer[]
  violations: TestViolation[]
  timeRemaining: number
  isSubmitted: boolean

  startTest: (testId: string, duration: number) => void
  saveAnswer: (answer: TestAnswer) => void
  addViolation: (violation: TestViolation) => void
  submitTest: (result: TestResult) => void
  resetTest: () => void
  setTimeRemaining: (time: number) => void
  initialize: () => void
}

export const useTestStore = create<TestStore>((set, get) => ({
  currentTestId: null,
  answers: [],
  violations: [],
  timeRemaining: 0,
  isSubmitted: false,

  initialize: () => {
    const currentTest = storage.getCurrentTest()
    if (currentTest) {
      set({
        currentTestId: currentTest.testId,
        answers: currentTest.answers || [],
        violations: storage.getTestViolations(currentTest.testId),
        timeRemaining: currentTest.timeRemaining || 0,
        isSubmitted: false
      })
    }
  },

  startTest: (testId: string, duration: number) => {
    // Check for saved progress
    const savedAnswers = storage.getTestAnswers(testId)

    set({
      currentTestId: testId,
      answers: savedAnswers?.answers || [],
      violations: storage.getTestViolations(testId),
      timeRemaining: savedAnswers?.timeRemaining || duration * 60, // Convert to seconds
      isSubmitted: false
    })

    // Save current test state
    storage.setCurrentTest({
      testId,
      answers: savedAnswers?.answers || [],
      timeRemaining: savedAnswers?.timeRemaining || duration * 60
    })
  },

  saveAnswer: (answer: TestAnswer) => {
    set((state) => {
      const existingIndex = state.answers.findIndex(
        (a) => a.questionId === answer.questionId
      )

      const newAnswers =
        existingIndex >= 0
          ? state.answers.map((a, i) => (i === existingIndex ? answer : a))
          : [...state.answers, answer]

      // Auto-save to localStorage
      if (state.currentTestId) {
        storage.setTestAnswers(state.currentTestId, {
          answers: newAnswers,
          timeRemaining: state.timeRemaining
        })
      }

      return { answers: newAnswers }
    })
  },

  addViolation: (violation: TestViolation) => {
    const state = get()
    if (!state.currentTestId) return

    storage.addTestViolation(state.currentTestId, violation)
    set((state) => ({
      violations: [...state.violations, violation]
    }))
  },

  submitTest: (result: TestResult) => {
    storage.addTestResult(result)

    // Clear current test state
    if (get().currentTestId) {
      storage.removeTestAnswers(get().currentTestId!)
      storage.removeCurrentTest()
    }

    set({
      isSubmitted: true,
      currentTestId: null
    })
  },

  resetTest: () => {
    const testId = get().currentTestId
    if (testId) {
      storage.removeTestAnswers(testId)
    }
    storage.removeCurrentTest()

    set({
      currentTestId: null,
      answers: [],
      violations: [],
      timeRemaining: 0,
      isSubmitted: false
    })
  },

  setTimeRemaining: (time: number) => {
    set({ timeRemaining: time })

    // Update saved state
    const state = get()
    if (state.currentTestId) {
      storage.setCurrentTest({
        testId: state.currentTestId,
        answers: state.answers,
        timeRemaining: time
      })
    }
  }
}))
