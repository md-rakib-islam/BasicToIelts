import { useEffect, useState, useCallback } from 'react'
import { lockdownBrowser, LockdownViolation } from '@/lib/utils/lockdown-browser'
import { useTestStore } from '@/store/testStore'

const MAX_VIOLATIONS = 3

export function useLockdown(testId: string) {
  const [violationCount, setViolationCount] = useState(0)
  const [showWarning, setShowWarning] = useState(false)
  const [lastViolation, setLastViolation] = useState<LockdownViolation | null>(null)
  const { addViolation: addViolationToStore } = useTestStore()

  const handleViolation = useCallback(
    (violation: LockdownViolation) => {
      setViolationCount((prev) => prev + 1)
      setLastViolation(violation)
      setShowWarning(true)

      // Store violation
      addViolationToStore({
        id: Math.random().toString(36).substr(2, 9),
        testId,
        type: violation.type,
        timestamp: new Date(violation.timestamp).toISOString()
      })

      // Auto-hide warning after 3 seconds
      setTimeout(() => setShowWarning(false), 3000)
    },
    [testId, addViolationToStore]
  )

  useEffect(() => {
    lockdownBrowser.onViolation(handleViolation)

    return () => {
      lockdownBrowser.clearCallbacks()
    }
  }, [handleViolation])

  const dismissWarning = useCallback(() => {
    setShowWarning(false)
  }, [])

  return {
    violationCount,
    showWarning,
    lastViolation,
    dismissWarning,
    shouldAutoSubmit: violationCount >= MAX_VIOLATIONS,
    remainingAttempts: Math.max(0, MAX_VIOLATIONS - violationCount)
  }
}
