import Link from 'next/link'
import { TestResult } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { mockTests } from '@/lib/mock-data/mock-tests'
import { FileText, Calendar } from 'lucide-react'

interface TestHistoryProps {
  testResults: TestResult[]
}

export function TestHistory({ testResults }: TestHistoryProps) {
  if (testResults.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Test History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground mb-4">You haven't taken any tests yet</p>
            <Link href="/mock-test">
              <Button>Take a Mock Test</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    )
  }

  const sortedResults = [...testResults].sort(
    (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>Test History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedResults.map((result) => {
            const test = mockTests.find((t) => t.id === result.testId)
            if (!test) return null

            return (
              <div
                key={result.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
              >
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">{test.title}</h4>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(result.completedAt).toLocaleDateString()}</span>
                    </div>
                    {result.violations > 0 && (
                      <Badge variant="outline" className="text-xs">
                        {result.violations} violation{result.violations > 1 ? 's' : ''}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {result.bandScore.overall?.toFixed(1) || 'N/A'}
                    </div>
                    <div className="text-xs text-muted-foreground">Band Score</div>
                  </div>
                  <Link href={`/mock-test/result/${result.id}`}>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
