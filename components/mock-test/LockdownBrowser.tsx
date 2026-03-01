'use client'

import { useEffect } from 'react'
import { lockdownBrowser } from '@/lib/utils/lockdown-browser'
import { useLockdown } from '@/hooks/useLockdown'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { AlertTriangle } from 'lucide-react'

interface LockdownBrowserProps {
  testId: string
  onAutoSubmit: () => void
  children: React.ReactNode
}

export function LockdownBrowser({ testId, onAutoSubmit, children }: LockdownBrowserProps) {
  const {
    violationCount,
    showWarning,
    lastViolation,
    dismissWarning,
    shouldAutoSubmit,
    remainingAttempts
  } = useLockdown(testId)

  useEffect(() => {
    // Initialize lockdown mode
    lockdownBrowser.initializeLockdown()
    lockdownBrowser.enterFullscreen()

    return () => {
      // Cleanup on unmount
      lockdownBrowser.removeLockdown()
      lockdownBrowser.exitFullscreen()
    }
  }, [])

  useEffect(() => {
    // Auto-submit if max violations reached
    if (shouldAutoSubmit) {
      onAutoSubmit()
    }
  }, [shouldAutoSubmit, onAutoSubmit])

  return (
    <>
      {children}

      {/* Violation Warning Modal */}
      <Dialog open={showWarning} onOpenChange={dismissWarning}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-orange-600">
              <AlertTriangle className="h-6 w-6" />
              Test Violation Detected
            </DialogTitle>
            <DialogDescription>
              {lastViolation?.message}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-900 rounded-lg p-4">
              <div className="text-sm">
                <strong>Violations:</strong> {violationCount} / 3
              </div>
              <div className="text-sm mt-1">
                <strong>Remaining attempts:</strong> {remainingAttempts}
              </div>
            </div>

            {violationCount === 2 && (
              <div className="bg-destructive/10 border border-destructive rounded-lg p-4">
                <p className="text-sm text-destructive font-semibold">
                  ⚠️ Final Warning: One more violation will automatically submit your test!
                </p>
              </div>
            )}

            <div className="text-sm text-muted-foreground">
              <p className="mb-2">Avoid these actions during the test:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Switching tabs or windows</li>
                <li>Exiting fullscreen mode</li>
                <li>Right-clicking or using copy/paste</li>
                <li>Using keyboard shortcuts (Ctrl+C, etc.)</li>
              </ul>
            </div>

            <Button onClick={dismissWarning} className="w-full">
              I Understand - Continue Test
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
