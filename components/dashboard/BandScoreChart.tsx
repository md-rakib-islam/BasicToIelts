'use client'

import { TestResult } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

interface BandScoreChartProps {
  testResults: TestResult[]
}

export function BandScoreChart({ testResults }: BandScoreChartProps) {
  const sortedResults = [...testResults].sort(
    (a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime()
  )

  const chartData = sortedResults.map((result, index) => ({
    name: `Test ${index + 1}`,
    date: new Date(result.completedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    overall: result.bandScore.overall || 0,
    listening: result.bandScore.listening || 0,
    reading: result.bandScore.reading || 0,
    writing: result.bandScore.writing || 0,
    speaking: result.bandScore.speaking || 0
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Band Score Progress</CardTitle>
        <CardDescription>Track your improvement over time</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 9]} ticks={[0, 3, 6, 9]} />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="overall"
              stroke="hsl(var(--primary))"
              strokeWidth={3}
              name="Overall"
            />
            <Line
              type="monotone"
              dataKey="listening"
              stroke="#8884d8"
              strokeWidth={2}
              name="Listening"
            />
            <Line
              type="monotone"
              dataKey="reading"
              stroke="#82ca9d"
              strokeWidth={2}
              name="Reading"
            />
            <Line
              type="monotone"
              dataKey="writing"
              stroke="#ffc658"
              strokeWidth={2}
              name="Writing"
            />
            <Line
              type="monotone"
              dataKey="speaking"
              stroke="#ff7c7c"
              strokeWidth={2}
              name="Speaking"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
