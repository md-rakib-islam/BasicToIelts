import { create } from 'zustand'
import { Enrollment } from '@/types'
import { storage } from '@/lib/utils/localStorage'

interface CourseStore {
  enrollments: Enrollment[]
  isEnrolled: (courseId: string, userId: string) => boolean
  enroll: (courseId: string, userId: string) => void
  updateProgress: (enrollmentId: string, progress: number, completedLessons: string[]) => void
  getEnrollment: (courseId: string, userId: string) => Enrollment | undefined
  initialize: () => void
}

export const useCourseStore = create<CourseStore>((set, get) => ({
  enrollments: [],

  initialize: () => {
    const enrollments = storage.getEnrollments()
    set({ enrollments })
  },

  isEnrolled: (courseId: string, userId: string) => {
    const enrollments = get().enrollments
    return enrollments.some(
      (e) => e.courseId === courseId && e.userId === userId
    )
  },

  enroll: (courseId: string, userId: string) => {
    const enrollment: Enrollment = {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      courseId,
      enrolledAt: new Date().toISOString(),
      progress: 0,
      completedLessons: []
    }

    storage.addEnrollment(enrollment)
    set((state) => ({
      enrollments: [...state.enrollments, enrollment]
    }))
  },

  updateProgress: (enrollmentId: string, progress: number, completedLessons: string[]) => {
    set((state) => ({
      enrollments: state.enrollments.map((e) =>
        e.id === enrollmentId
          ? { ...e, progress, completedLessons }
          : e
      )
    }))

    // Update localStorage
    const enrollments = get().enrollments
    storage.setEnrollments(enrollments)
  },

  getEnrollment: (courseId: string, userId: string) => {
    const enrollments = get().enrollments
    return enrollments.find(
      (e) => e.courseId === courseId && e.userId === userId
    )
  }
}))
