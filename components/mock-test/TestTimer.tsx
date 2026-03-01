'use client'

import { useTestTimer } from '@/hooks/useTestTimer'
import { Clock } from 'lucide-react'
import { Card } from '@/components/ui/card'

export function TestTimer() {
  const { timeRemaining, formattedTime, isExpired } = useTestTimer()

  const getTimeColor = () => {
    if (isExpired) return 'text-destructive'
    if (timeRemaining < 300) return 'text-orange-600' // Less than 5 minutes
    if (timeRemaining < 600) return 'text-yellow-600' // Less than 10 minutes
    return 'text-foreground'
  }

  return (
    <Card className="p-4 sticky top-4">
      <div className="flex items-center gap-3">
        <Clock className={`h-5 w-5 ${getTimeColor()}`} />
        <div>
          <div className="text-sm text-muted-foreground">Time Remaining</div>
          <div className={`text-2xl font-mono font-bold ${getTimeColor()}`}>
            {formattedTime}
          </div>
        </div>
      </div>
      {timeRemaining < 300 && !isExpired && (
        <div className="mt-2 text-xs text-orange-600">
          Less than 5 minutes remaining!
        </div>
      )}
      {isExpired && (
        <div className="mt-2 text-xs text-destructive font-semibold">
          Time's up! Submitting test...
        </div>
      )}
    </Card>
  )
}
