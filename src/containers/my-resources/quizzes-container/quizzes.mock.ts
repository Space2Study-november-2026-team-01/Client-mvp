import { AxiosHeaders, AxiosResponse } from 'axios'

import type { ResourceService } from '~/services/resource-service'
import { Quiz, SortEnum } from '~/types'

export const mockQuizzes: Quiz[] = [
  {
    _id: 'mock-quiz-1',
    title: 'Advanced Quantum Mechanics: Basic Knowledge Test',
    description: '',
    items: [],
    author: 'mock-author',
    category: { _id: 'mock-category', name: 'Category' },
    createdAt: '2023-07-17T00:00:00.000Z',
    updatedAt: '2023-07-17T00:00:00.000Z'
  },
  {
    _id: 'mock-quiz-2',
    title: 'Advanced Quantum Mechanics: Theoretical Concepts Test',
    description: '',
    items: [],
    author: 'mock-author',
    category: { _id: 'mock-category', name: 'Category' },
    createdAt: '2023-07-13T00:00:00.000Z',
    updatedAt: '2023-07-13T00:00:00.000Z'
  },
  {
    _id: 'mock-quiz-3',
    title: 'Advanced Quantum Mechanics: Modern Physics Part 1',
    description: '',
    items: [],
    author: 'mock-author',
    category: { _id: 'mock-category', name: 'Category' },
    createdAt: '2023-07-05T00:00:00.000Z',
    updatedAt: '2023-07-05T00:00:00.000Z'
  },
  {
    _id: 'mock-quiz-4',
    title: 'Advanced Quantum Mechanics: Modern Physics Part 2',
    description: '',
    items: [],
    author: 'mock-author',
    category: { _id: 'mock-category', name: 'Category' },
    createdAt: '2023-07-04T00:00:00.000Z',
    updatedAt: '2023-07-04T00:00:00.000Z'
  },
  {
    _id: 'mock-quiz-5',
    title: 'Advanced Quantum Mechanics: Trial Lesson',
    description: '',
    items: [],
    author: 'mock-author',
    category: { _id: 'mock-category', name: 'Category' },
    createdAt: '2023-07-01T00:00:00.000Z',
    updatedAt: '2023-07-01T00:00:00.000Z'
  }
]

export function mockResponse<T>(data: T): AxiosResponse<T> {
  return {
    data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config: { headers: new AxiosHeaders() }
  }
}

export type QuizzesService = Pick<
  typeof ResourceService,
  'getQuizzes' | 'getResourcesCategoriesNames'
>

export const createMockQuizzesService = (): QuizzesService => {
  return {
    getQuizzes: (params) => {
      const { title = '', categories = [], sort, skip = 0 } = params ?? {}
      const matching = mockQuizzes.filter(
        (quiz) =>
          quiz.title.toLowerCase().includes(title.toLowerCase()) &&
          (!categories.length ||
            categories.includes(quiz.category?._id ?? 'null'))
      )

      if (sort) {
        matching.sort((a, b) => {
          const value = (quiz: Quiz) =>
            sort.orderBy === 'updatedAt'
              ? quiz.updatedAt
              : sort.orderBy === 'category'
                ? (quiz.category?.name ?? '')
                : quiz.title
          const result = value(a).localeCompare(value(b))
          return sort.order === SortEnum.Asc ? result : -result
        })
      }

      const limit = params?.limit ?? matching.length
      return Promise.resolve(
        mockResponse({
          count: matching.length,
          items: matching.slice(skip, skip + limit)
        })
      )
    },
    getResourcesCategoriesNames: () =>
      Promise.resolve(
        mockResponse([{ _id: 'mock-category', name: 'Category' }])
      )
  }
}
