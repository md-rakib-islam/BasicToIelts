import { STORAGE_KEYS } from '../constants'
import type { User, Enrollment, TestResult, TestViolation } from '@/types'

export const storage = {
  // User
  getUser: (): User | null => {
    if (typeof window === 'undefined') return null
    const data = localStorage.getItem(STORAGE_KEYS.USER)
    return data ? JSON.parse(data) : null
  },

  setUser: (user: User): void => {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
  },

  removeUser: (): void => {
    if (typeof window === 'undefined') return
    localStorage.removeItem(STORAGE_KEYS.USER)
  },

  // Enrollments
  getEnrollments: (): Enrollment[] => {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(STORAGE_KEYS.ENROLLMENTS)
    return data ? JSON.parse(data) : []
  },

  setEnrollments: (enrollments: Enrollment[]): void => {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.ENROLLMENTS, JSON.stringify(enrollments))
  },

  addEnrollment: (enrollment: Enrollment): void => {
    const enrollments = storage.getEnrollments()
    enrollments.push(enrollment)
    storage.setEnrollments(enrollments)
  },

  // Test Results
  getTestResults: (): TestResult[] => {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(STORAGE_KEYS.TEST_RESULTS)
    return data ? JSON.parse(data) : []
  },

  setTestResults: (results: TestResult[]): void => {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.TEST_RESULTS, JSON.stringify(results))
  },

  addTestResult: (result: TestResult): void => {
    const results = storage.getTestResults()
    results.push(result)
    storage.setTestResults(results)
  },

  // Test Violations
  getTestViolations: (testId: string): TestViolation[] => {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(STORAGE_KEYS.TEST_VIOLATIONS)
    const allViolations: Record<string, TestViolation[]> = data ? JSON.parse(data) : {}
    return allViolations[testId] || []
  },

  addTestViolation: (testId: string, violation: TestViolation): void => {
    if (typeof window === 'undefined') return
    const data = localStorage.getItem(STORAGE_KEYS.TEST_VIOLATIONS)
    const allViolations: Record<string, TestViolation[]> = data ? JSON.parse(data) : {}

    if (!allViolations[testId]) {
      allViolations[testId] = []
    }

    allViolations[testId].push(violation)
    localStorage.setItem(STORAGE_KEYS.TEST_VIOLATIONS, JSON.stringify(allViolations))
  },

  // Current Test State
  getCurrentTest: () => {
    if (typeof window === 'undefined') return null
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_TEST)
    return data ? JSON.parse(data) : null
  },

  setCurrentTest: (testData: any) => {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.CURRENT_TEST, JSON.stringify(testData))
  },

  removeCurrentTest: () => {
    if (typeof window === 'undefined') return
    localStorage.removeItem(STORAGE_KEYS.CURRENT_TEST)
  },

  // Test Answers (auto-save)
  getTestAnswers: (testId: string) => {
    if (typeof window === 'undefined') return null
    const key = `${STORAGE_KEYS.TEST_ANSWERS}_${testId}`
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : null
  },

  setTestAnswers: (testId: string, answers: any) => {
    if (typeof window === 'undefined') return
    const key = `${STORAGE_KEYS.TEST_ANSWERS}_${testId}`
    localStorage.setItem(key, JSON.stringify(answers))
  },

  removeTestAnswers: (testId: string) => {
    if (typeof window === 'undefined') return
    const key = `${STORAGE_KEYS.TEST_ANSWERS}_${testId}`
    localStorage.removeItem(key)
  }
}
