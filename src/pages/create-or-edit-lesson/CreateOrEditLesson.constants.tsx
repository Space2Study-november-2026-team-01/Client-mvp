import { emptyField } from '~/utils/validations/common'
import { Lesson, LessonData } from '~/types'

export const validations = {
  title: (value: string | null) =>
    emptyField(value?.trim() ?? null, 'lesson.errorMessages.title'),
  description: (value: string) =>
    emptyField(value.trim(), 'lesson.errorMessages.description')
}

export const initialValues: LessonData = {
  title: '',
  description: '',
  content: '',
  attachments: [],
  category: null
}

export const mockLessonId = 'test-lesson'

export const mockLesson: LessonData = {
  title: 'Introduction to algebra',
  description: 'Learn the fundamentals of algebra.',
  content: '',
  attachments: [],
  category: null
}

export const defaultResponse: Lesson = {
  attachments: [],
  author: '',
  createdAt: '',
  description: '',
  title: '',
  updatedAt: '',
  _id: '',
  content: '',
  category: null
}

export const myResourcesPath = '/my-resources'
