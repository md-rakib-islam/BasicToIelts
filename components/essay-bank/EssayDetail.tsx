'use client'

import { useState } from 'react'
import { Essay } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { ArrowLeft, BookOpen } from 'lucide-react'
import Link from 'next/link'

interface EssayDetailProps {
  essay: Essay
}

export function EssayDetail({ essay }: EssayDetailProps) {
  const [selectedVocab, setSelectedVocab] = useState<typeof essay.vocabularyHighlights[0] | null>(null)

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/essay-bank">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Essay Bank
            </Button>
          </Link>

          <div className="flex items-start justify-between gap-4 mb-4">
            <h1 className="text-4xl font-bold flex-1">{essay.title}</h1>
            <Badge variant="secondary" className="text-2xl px-4 py-2 shrink-0">
              Band {essay.bandScore}
            </Badge>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            <Badge>{essay.topic}</Badge>
            <Badge variant="outline">{essay.type === 'task-1' ? 'Task 1' : 'Task 2'}</Badge>
            <Badge variant="outline">{essay.wordCount} words</Badge>
          </div>
        </div>

        {/* Question */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Essay Question</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg leading-relaxed">{essay.question}</p>
          </CardContent>
        </Card>

        {/* Model Answer */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Model Answer</CardTitle>
            <CardDescription>
              Click on highlighted words to see vocabulary explanations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-lg max-w-none dark:prose-invert">
              {essay.modelAnswer.split('\n\n').map((paragraph, index) => {
                let processedParagraph = paragraph

                // Highlight vocabulary words
                essay.vocabularyHighlights.forEach((vocab) => {
                  const regex = new RegExp(`\\b${vocab.word}\\b`, 'gi')
                  processedParagraph = processedParagraph.replace(
                    regex,
                    `<mark class="bg-primary/20 cursor-pointer hover:bg-primary/30 transition-colors px-1 rounded" data-vocab="${vocab.word}">$&</mark>`
                  )
                })

                return (
                  <p
                    key={index}
                    className="mb-4 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: processedParagraph }}
                    onClick={(e) => {
                      const target = e.target as HTMLElement
                      if (target.tagName === 'MARK') {
                        const vocabWord = target.getAttribute('data-vocab')
                        const vocab = essay.vocabularyHighlights.find(
                          (v) => v.word.toLowerCase() === vocabWord?.toLowerCase()
                        )
                        if (vocab) setSelectedVocab(vocab)
                      }
                    }}
                  />
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Vocabulary */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Key Vocabulary</CardTitle>
            <CardDescription>
              Click any word to see detailed explanation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {essay.vocabularyHighlights.map((vocab, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedVocab(vocab)}
                  className="text-left p-4 rounded-lg border hover:bg-accent transition-colors"
                >
                  <div className="font-semibold text-primary mb-1">{vocab.word}</div>
                  <div className="text-sm text-muted-foreground">{vocab.meaning}</div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Band Score Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Task Response</h4>
                <p className="text-sm text-muted-foreground">{essay.analysis.taskResponse}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Coherence and Cohesion</h4>
                <p className="text-sm text-muted-foreground">{essay.analysis.coherenceCohesion}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Lexical Resource</h4>
                <p className="text-sm text-muted-foreground">{essay.analysis.lexicalResource}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Grammatical Range and Accuracy</h4>
                <p className="text-sm text-muted-foreground">{essay.analysis.grammaticalRange}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Vocabulary Modal */}
        <Dialog open={!!selectedVocab} onOpenChange={() => setSelectedVocab(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="text-2xl text-primary flex items-center gap-2">
                <BookOpen className="h-6 w-6" />
                {selectedVocab?.word}
              </DialogTitle>
            </DialogHeader>
            {selectedVocab && (
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-1">Meaning:</h4>
                  <p className="text-muted-foreground">{selectedVocab.meaning}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Example:</h4>
                  <p className="text-muted-foreground italic">{selectedVocab.example}</p>
                </div>
                {selectedVocab.synonyms && selectedVocab.synonyms.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-2">Synonyms:</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedVocab.synonyms.map((synonym, index) => (
                        <Badge key={index} variant="secondary">
                          {synonym}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
