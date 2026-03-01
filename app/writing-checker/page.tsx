'use client'

import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { generateAIFeedback } from '@/lib/utils/ai-feedback-generator'
import { PenTool, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react'
import { toast } from 'sonner'

export default function WritingCheckerPage() {
  const [text, setText] = useState('')
  const [result, setResult] = useState<ReturnType<typeof generateAIFeedback> | null>(null)
  const [isChecking, setIsChecking] = useState(false)

  const wordCount = text.trim().split(/\s+/).filter(Boolean).length

  const handleCheck = async () => {
    if (wordCount < 50) {
      toast.error('Please write at least 50 words')
      return
    }

    setIsChecking(true)

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const feedback = generateAIFeedback(text, wordCount)
    setResult(feedback)
    setIsChecking(false)
    toast.success('Analysis complete!')
  }

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600'
    if (score >= 7) return 'text-blue-600'
    if (score >= 6) return 'text-yellow-600'
    return 'text-orange-600'
  }

  const getScorePercentage = (score: number) => {
    return ((score - 5.5) / 3.5) * 100
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-2">
              <Sparkles className="h-10 w-10 text-primary" />
              AI Writing Checker
            </h1>
            <p className="text-xl text-muted-foreground">
              Get instant feedback on your IELTS writing with AI-powered analysis
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PenTool className="h-5 w-5" />
                  Your Essay
                </CardTitle>
                <CardDescription>
                  Paste your IELTS essay below (minimum 50 words)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Paste your essay here..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="min-h-[400px] resize-none"
                />

                <div className="flex items-center justify-between mt-4">
                  <div className="text-sm text-muted-foreground">
                    Word count: <span className="font-semibold">{wordCount}</span>
                    {wordCount < 150 && wordCount > 0 && (
                      <span className="text-orange-600 ml-2">
                        (Minimum 150 for Task 1, 250 for Task 2)
                      </span>
                    )}
                  </div>
                  <Button
                    onClick={handleCheck}
                    disabled={isChecking || wordCount < 50}
                  >
                    {isChecking ? (
                      <>
                        <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4 mr-2" />
                        Check Writing
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Results Section */}
            <Card>
              <CardHeader>
                <CardTitle>Analysis Results</CardTitle>
                <CardDescription>
                  {result
                    ? 'Your estimated IELTS writing band score'
                    : 'Results will appear here after checking'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!result ? (
                  <div className="flex items-center justify-center h-[400px] text-muted-foreground">
                    <div className="text-center">
                      <AlertCircle className="h-16 w-16 mx-auto mb-4 opacity-50" />
                      <p>Submit your essay to see the analysis</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Overall Score */}
                    <div className="text-center p-6 bg-primary/5 rounded-lg">
                      <div className="text-sm text-muted-foreground mb-2">
                        Overall Band Score
                      </div>
                      <div className={`text-6xl font-bold ${getScoreColor(result.overallScore)}`}>
                        {result.overallScore}
                      </div>
                    </div>

                    {/* Individual Scores */}
                    <div className="space-y-4">
                      {/* Grammar */}
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="font-medium">Grammar & Accuracy</span>
                          <Badge variant="secondary">{result.grammarScore}</Badge>
                        </div>
                        <Progress value={getScorePercentage(result.grammarScore)} />
                      </div>

                      {/* Vocabulary */}
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="font-medium">Vocabulary</span>
                          <Badge variant="secondary">{result.vocabularyScore}</Badge>
                        </div>
                        <Progress value={getScorePercentage(result.vocabularyScore)} />
                      </div>

                      {/* Coherence */}
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="font-medium">Coherence & Cohesion</span>
                          <Badge variant="secondary">{result.coherenceScore}</Badge>
                        </div>
                        <Progress value={getScorePercentage(result.coherenceScore)} />
                      </div>
                    </div>

                    {/* Detailed Feedback */}
                    <div className="pt-4 border-t">
                      <h4 className="font-semibold mb-3">Detailed Feedback:</h4>
                      <div className="prose prose-sm max-w-none dark:prose-invert">
                        {result.feedback.split('\n\n').map((paragraph, index) => (
                          <p key={index} className="text-sm leading-relaxed mb-3">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Suggestions */}
                    <div className="pt-4 border-t">
                      <h4 className="font-semibold mb-3">Suggestions for Improvement:</h4>
                      <ul className="space-y-2">
                        {result.suggestions.map((suggestion, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{suggestion}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Disclaimer */}
                    <div className="pt-4 border-t">
                      <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900 rounded-lg p-4">
                        <p className="text-xs text-amber-800 dark:text-amber-200">
                          <strong>Note:</strong> This is a demo AI checker. Scores and feedback
                          are generated for demonstration purposes and may not reflect actual
                          IELTS scoring criteria. For accurate assessment, consult an IELTS expert.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Example Section */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-xl font-bold text-primary">1</span>
                  </div>
                  <h4 className="font-semibold mb-2">Paste Your Essay</h4>
                  <p className="text-sm text-muted-foreground">
                    Copy and paste your IELTS writing task into the checker
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-xl font-bold text-primary">2</span>
                  </div>
                  <h4 className="font-semibold mb-2">AI Analysis</h4>
                  <p className="text-sm text-muted-foreground">
                    Our AI analyzes grammar, vocabulary, and coherence
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-xl font-bold text-primary">3</span>
                  </div>
                  <h4 className="font-semibold mb-2">Get Feedback</h4>
                  <p className="text-sm text-muted-foreground">
                    Receive detailed feedback and improvement suggestions
                  </p>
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
