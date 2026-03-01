import { useEffect } from 'react'
import { useCourseStore } from '@/store/courseStore'
import { useAuth } from './useAuth'

export function useEnrollment() {
  const { user } = useAuth()
  const { enrollments, isEnrolled, enroll, updateProgress, getEnrollment, initialize } =
    useCourseStore()

  useEffect(() => {
    initialize()
  }, [initialize])

  const enrollInCourse = (courseId: string) => {
    if (!user) return false
    if (isEnrolled(courseId, user.id)) return false

    enroll(courseId, user.id)
    return true
  }

  const checkEnrollment = (courseId: string) => {
    if (!user) return false
    return isEnrolled(courseId, user.id)
  }

  const getCourseEnrollment = (courseId: string) => {
    if (!user) return undefined
    return getEnrollment(courseId, user.id)
  }

  const updateCourseProgress = (courseId: string, progress: number, completedLessons: string[]) => {
    if (!user) return
    const enrollment = getEnrollment(courseId, user.id)
    if (!enrollment) return

    updateProgress(enrollment.id, progress, completedLessons)
  }

  return {
    enrollments,
    enrollInCourse,
    checkEnrollment,
    getCourseEnrollment,
    updateCourseProgress
  }
}
