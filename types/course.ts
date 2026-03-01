export interface Instructor {
  id: string
  name: string
  title: string
  image: string
  bio: string
}

export interface Lesson {
  id: string
  title: string
  description: string
  duration: number // in minutes
  videoUrl: string
  pdfUrl?: string
  order: number
}

export interface Course {
  id: string
  title: string
  description: string
  shortDescription: string
  instructor: Instructor
  thumbnail: string
  price: number
  currency: string
  duration: string // e.g., "8 weeks"
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  category: 'listening' | 'reading' | 'writing' | 'speaking' | 'comprehensive'
  lessons: Lesson[]
  features: string[]
  targetBand: string // e.g., "7.0+"
  enrolled: number
  rating: number
}

export interface Enrollment {
  id: string
  userId: string
  courseId: string
  enrolledAt: string
  progress: number // 0-100
  completedLessons: string[]
  lastAccessedLesson?: string
}

export interface PaymentMethod {
  id: string
  name: string
  icon: string
  instructions: string
}
