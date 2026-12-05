// src/mocks/tutoringCategories.ts
export interface MockCategory {
  _id: string
  name: string
}

export interface MockSubject {
  _id: string
  name: string
  category: {
    _id: string
    name: string
  }
}

export const mockCategories: MockCategory[] = [
  { _id: 'cat-1', name: 'Mathematics' },
  { _id: 'cat-2', name: 'Marketing' },
  { _id: 'cat-3', name: 'Music' },
  { _id: 'cat-4', name: 'Design' },
  { _id: 'cat-5', name: 'Management' },
  { _id: 'cat-6', name: 'Science' }
]

export const mockSubjects: MockSubject[] = [
  {
    _id: 'sub-1',
    name: 'Mathematics',
    category: { _id: 'cat-1', name: 'Mathematics' }
  },
  {
    _id: 'sub-2',
    name: 'Higher Mathematics',
    category: { _id: 'cat-1', name: 'Mathematics' }
  },
  {
    _id: 'sub-3',
    name: 'Marketing Strategy',
    category: { _id: 'cat-2', name: 'Marketing' }
  },
  { _id: 'sub-4', name: 'Marimba', category: { _id: 'cat-3', name: 'Music' } },
  {
    _id: 'sub-5',
    name: 'Motion Design',
    category: { _id: 'cat-4', name: 'Design' }
  },
  {
    _id: 'sub-6',
    name: 'Product Management',
    category: { _id: 'cat-5', name: 'Management' }
  },
  { _id: 'sub-7', name: 'Botany', category: { _id: 'cat-6', name: 'Science' } },
  {
    _id: 'sub-8',
    name: 'Biochemistry',
    category: { _id: 'cat-6', name: 'Science' }
  }
]

export const getMockCategories = () => Promise.resolve({ data: mockCategories })

export const getMockSubjects = () => Promise.resolve({ data: mockSubjects })
