import Link from 'next/link'
import { Essay } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { BookOpen, Calendar } from 'lucide-react'

interface EssayCardProps {
  essay: Essay
}

export function EssayCard({ essay }: EssayCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between gap-4 mb-2">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">{essay.title}</CardTitle>
            <CardDescription className="text-sm">{essay.question}</CardDescription>
          </div>
          <Badge variant="secondary" className="text-lg px-3 py-1 shrink-0">
            {essay.bandScore}
          </Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">{essay.topic}</Badge>
          <Badge variant="outline">{essay.type === 'task-1' ? 'Task 1' : 'Task 2'}</Badge>
          <Badge variant="outline">{essay.wordCount} words</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <BookOpen className="h-4 w-4" />
              <span>{essay.vocabularyHighlights.length} vocabulary highlights</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>{new Date(essay.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="pt-3">
            <Link href={`/essay-bank/${essay.id}`}>
              <Button variant="outline" className="w-full">
                Read Essay
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
