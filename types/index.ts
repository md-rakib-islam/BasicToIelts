export * from './user'
export * from './course'
export * from './test'
export * from './essay'

export interface Testimonial {
  id: string
  name: string
  role: string
  image: string
  content: string
  rating: number
  bandScore?: string
  date: string
}

export interface Stats {
  totalStudents: number
  averageBandScore: number
  successRate: number
  coursesOffered: number
}
