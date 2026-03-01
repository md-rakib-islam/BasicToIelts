import Link from 'next/link'
import { Enrollment } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { courses } from '@/lib/mock-data/courses'
import { BookOpen } from 'lucide-react'

interface EnrolledCoursesProps {
  enrollments: Enrollment[]
}

export function EnrolledCourses({ enrollments }: EnrolledCoursesProps) {
  if (enrollments.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Enrolled Courses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground mb-4">You haven't enrolled in any courses yet</p>
            <Link href="/courses">
              <Button>Browse Courses</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Courses</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-4">
          {enrollments.map((enrollment) => {
            const course = courses.find((c) => c.id === enrollment.courseId)
            if (!course) return null

            return (
              <div key={enrollment.id} className="p-4 border rounded-lg hover:bg-accent transition-colors">
                <h3 className="font-semibold mb-2 line-clamp-1">{course.title}</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Progress</span>
                    <span>{enrollment.progress}%</span>
                  </div>
                  <Progress value={enrollment.progress} />
                  <div className="text-xs text-muted-foreground">
                    {enrollment.completedLessons.length} of {course.lessons.length} lessons completed
                  </div>
                </div>
                <Link href={`/courses/${course.id}`}>
                  <Button variant="outline" size="sm" className="w-full mt-3">
                    Continue Learning
                  </Button>
                </Link>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
