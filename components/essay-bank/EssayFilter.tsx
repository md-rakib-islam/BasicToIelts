'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ESSAY_TOPICS, IELTS_BAND_SCORES } from '@/lib/constants'
import { EssayFilter as FilterType } from '@/types'
import { Search } from 'lucide-react'

interface EssayFilterProps {
  filters: FilterType
  onFiltersChange: (filters: FilterType) => void
}

export function EssayFilter({ filters, onFiltersChange }: EssayFilterProps) {
  const updateFilter = (key: keyof FilterType, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value === filters[key] ? undefined : value
    })
  }

  return (
    <div className="space-y-6 sticky top-20">
      {/* Search */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Search</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search essays..."
              value={filters.search || ''}
              onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
              className="pl-9"
            />
          </div>
        </CardContent>
      </Card>

      {/* Band Score */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Band Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {IELTS_BAND_SCORES.filter(score => score >= 7.0).map((score) => (
              <Badge
                key={score}
                variant={filters.bandScore === score ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => updateFilter('bandScore', score)}
              >
                {score}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Topic */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Topic</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {ESSAY_TOPICS.map((topic) => (
              <button
                key={topic}
                onClick={() => updateFilter('topic', topic)}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                  filters.topic === topic
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-accent'
                }`}
              >
                {topic.charAt(0).toUpperCase() + topic.slice(1)}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Type */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Task Type</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {['task-1', 'task-2'].map((type) => (
              <button
                key={type}
                onClick={() => updateFilter('type', type as 'task-1' | 'task-2')}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                  filters.type === type
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-accent'
                }`}
              >
                {type === 'task-1' ? 'Task 1 (Academic)' : 'Task 2 (Essay)'}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Clear Filters */}
      {(filters.topic || filters.bandScore || filters.type || filters.search) && (
        <button
          onClick={() => onFiltersChange({})}
          className="w-full text-sm text-primary hover:underline"
        >
          Clear all filters
        </button>
      )}
    </div>
  )
}
