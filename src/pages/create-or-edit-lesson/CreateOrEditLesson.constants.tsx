import { emptyField } from '~/utils/validations/common'
import { Lesson, LessonData } from '~/types'
import { authRoutes } from '~/router/constants/authRoutes'

export const validations = {
  title: (value: string | null) =>
    emptyField(value, 'lesson.errorMessages.title'),
  description: (value: string) =>
    emptyField(value, 'lesson.errorMessages.description')
}

export const initialValues: LessonData = {
  title: '',
  description: '',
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

export const myResourcesPath = authRoutes.myResources.lessons.path
