import { LessonData } from '~/types'

export const mockLessonId = 'test-lesson'

const algebra: LessonData = {
  title: 'Introduction to algebra',
  description: 'Learn the fundamentals of algebra.',
  content: '',
  attachments: [],
  category: null
}

export const mockLessons = [
  { _id: 'mock-lesson-1', ...algebra },
  {
    _id: 'mock-lesson-2',
    title: 'Introduction to geometry',
    description: 'Learn the fundamentals of geometry.',
    content: '',
    attachments: [],
    category: null
  }
]

export const findMockLesson = (id?: string): LessonData | undefined =>
  id === mockLessonId
    ? algebra
    : mockLessons.find((lesson) => lesson._id === id)
