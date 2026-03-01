'use client'

import { useState } from 'react'
import { Course } from '@/types'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { PAYMENT_METHODS } from '@/lib/constants'
import { useEnrollment } from '@/hooks/useEnrollment'
import { toast } from 'sonner'
import { CheckCircle2 } from 'lucide-react'

interface EnrollModalProps {
  course: Course
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EnrollModal({ course, open, onOpenChange }: EnrollModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const { enrollInCourse } = useEnrollment()

  const handleEnroll = async () => {
    if (!selectedMethod) {
      toast.error('Please select a payment method')
      return
    }

    setIsProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 1500))

    enrollInCourse(course.id)
    toast.success('Successfully enrolled in the course!')
    setIsProcessing(false)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Enroll in {course.title}</DialogTitle>
          <DialogDescription>
            Choose your payment method to complete enrollment
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Price */}
          <div className="bg-muted rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Course Price:</span>
              <span className="text-2xl font-bold">
                {course.currency} {course.price.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-3">
            <label className="text-sm font-medium">Select Payment Method:</label>
            {PAYMENT_METHODS.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                  selectedMethod === method.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="text-2xl">{method.icon}</div>
                  <div className="flex-1">
                    <div className="font-semibold mb-1">{method.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {method.instructions}
                    </div>
                  </div>
                  {selectedMethod === method.id && (
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Demo Notice */}
          <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900 rounded-lg p-4">
            <p className="text-sm text-amber-800 dark:text-amber-200">
              <strong>Demo Mode:</strong> This is a demonstration. No actual payment will be processed.
              Click "Complete Enrollment" to simulate payment.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
              disabled={isProcessing}
            >
              Cancel
            </Button>
            <Button
              onClick={handleEnroll}
              className="flex-1"
              disabled={!selectedMethod || isProcessing}
            >
              {isProcessing ? 'Processing...' : 'Complete Enrollment'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
