export const mockSubjectCategories = [
  { _id: 'mock-category-mathematics', name: 'Mathematics' },
  { _id: 'mock-category-marketing', name: 'Marketing' },
  { _id: 'mock-category-music', name: 'Music' },
  { _id: 'mock-category-design', name: 'Design' },
  { _id: 'mock-category-management', name: 'Management' },
  { _id: 'mock-category-science', name: 'Science' },
  { _id: 'mock-category-test-preparation', name: 'Test preparation' }
]

const mockSubjects = [
  {
    _id: 'mock-subject-botany',
    name: 'Botany',
    category: 'mock-category-science'
  },
  {
    _id: 'mock-subject-biochemistry',
    name: 'Biochemistry',
    category: 'mock-category-science'
  },
  {
    _id: 'mock-subject-genetics',
    name: 'Genetics',
    category: 'mock-category-science'
  },
  {
    _id: 'mock-subject-anatomy',
    name: 'Anatomy',
    category: 'mock-category-science'
  },
  {
    _id: 'mock-subject-zoology',
    name: 'Zoology',
    category: 'mock-category-science'
  },
  {
    _id: 'mock-subject-mathematics',
    name: 'Mathematics',
    category: 'mock-category-mathematics'
  },
  {
    _id: 'mock-subject-higher-mathematics',
    name: 'Higher Mathematics',
    category: 'mock-category-mathematics'
  },
  {
    _id: 'mock-subject-algebra',
    name: 'Algebra',
    category: 'mock-category-mathematics'
  },
  {
    _id: 'mock-subject-geometry',
    name: 'Geometry',
    category: 'mock-category-mathematics'
  },
  {
    _id: 'mock-subject-calculus',
    name: 'Calculus',
    category: 'mock-category-mathematics'
  },
  {
    _id: 'mock-subject-statistics',
    name: 'Statistics',
    category: 'mock-category-mathematics'
  },
  {
    _id: 'mock-subject-marketing-strategy',
    name: 'Marketing Strategy',
    category: 'mock-category-marketing'
  },
  {
    _id: 'mock-subject-marimba',
    name: 'Marimba',
    category: 'mock-category-music'
  },
  {
    _id: 'mock-subject-motion-design',
    name: 'Motion Design',
    category: 'mock-category-design'
  },
  {
    _id: 'mock-subject-product-management',
    name: 'Product Management',
    category: 'mock-category-management'
  },
  {
    _id: 'mock-subject-sat',
    name: 'SAT',
    category: 'mock-category-test-preparation'
  }
]

export const getMockSubjectCategories = () =>
  Promise.resolve({ data: mockSubjectCategories })

export const getMockSubjectsByCategory = (categoryId) =>
  Promise.resolve({
    data: mockSubjects.filter((subject) => subject.category === categoryId)
  })
