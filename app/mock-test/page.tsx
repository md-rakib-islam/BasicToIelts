'use client'

import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { mockTests } from '@/lib/mock-data/mock-tests'
import { Clock, FileText, Headphones, BookOpen, Mic } from 'lucide-react'

export default function MockTestPage() {
  const getTestIcon = (type: string) => {
    switch (type) {
      case 'listening':
        return <Headphones className="h-8 w-8" />
      case 'reading':
        return <BookOpen className="h-8 w-8" />
      case 'speaking':
        return <Mic className="h-8 w-8" />
      default:
        return <FileText className="h-8 w-8" />
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">IELTS Mock Tests</h1>
            <p className="text-xl text-muted-foreground mb-6">
              Practice with realistic IELTS tests in our secure lockdown browser
            </p>
            <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900 rounded-lg p-4 max-w-3xl mx-auto">
              <p className="text-sm text-amber-800 dark:text-amber-200">
                <strong>Important:</strong> Mock tests use a lockdown browser to simulate real exam conditions.
                Please ensure you won't be disturbed and are ready to complete the test in one session.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockTests.map((test) => (
              <Card key={test.id} className="flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      {getTestIcon(test.type)}
                    </div>
                    <Badge
                      variant={
                        test.difficulty === 'Easy'
                          ? 'secondary'
                          : test.difficulty === 'Medium'
                          ? 'default'
                          : 'destructive'
                      }
                    >
                      {test.difficulty}
                    </Badge>
                  </div>
                  <CardTitle>{test.title}</CardTitle>
                  <CardDescription>{test.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{test.totalDuration} minutes</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span>{test.sections.length} section{test.sections.length > 1 ? 's' : ''}</span>
                    </div>

                    <div className="pt-3 border-t">
                      <div className="text-sm font-medium mb-2">Sections:</div>
                      <div className="flex flex-wrap gap-1">
                        {test.sections.map((section) => (
                          <Badge key={section.id} variant="outline" className="text-xs">
                            {section.type}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link href={`/mock-test/${test.id}`} className="w-full">
                    <Button className="w-full">Start Test</Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Info Section */}
          <Card className="mt-12">
            <CardHeader>
              <CardTitle>About Lockdown Browser</CardTitle>
              <CardDescription>
                Our secure testing environment ensures realistic exam practice
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Features:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ Fullscreen mode (required)</li>
                    <li>✓ Tab switching detection</li>
                    <li>✓ Copy/paste prevention</li>
                    <li>✓ Auto-save progress every 30 seconds</li>
                    <li>✓ Automatic timer countdown</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Rules:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>⚠️ Maximum 3 violations allowed</li>
                    <li>⚠️ Test auto-submits after 3 violations</li>
                    <li>⚠️ Exiting fullscreen counts as violation</li>
                    <li>⚠️ Switching tabs counts as violation</li>
                    <li>⚠️ Test auto-submits when time expires</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
