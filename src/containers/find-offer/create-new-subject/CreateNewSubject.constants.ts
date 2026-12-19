import { emptyField, textField } from '~/utils/validations/common'
import { SelectFieldType } from '~/types'

export const mockCategoryOptions: SelectFieldType<string>[] = [
  {
    value: 'Mathematics',
    title: 'categoriesPage.newSubject.categoryOptions.mathematics'
  },
  { value: 'Music', title: 'categoriesPage.newSubject.categoryOptions.music' },
  {
    value: 'Cooking',
    title: 'categoriesPage.newSubject.categoryOptions.cooking'
  },
  { value: 'IT', title: 'categoriesPage.newSubject.categoryOptions.it' }
]

export const mockExistingSubjects = [
  'Algebra',
  'Geometry',
  'English',
  'Physics'
]

export const validations = {
  category: (value: string | null) =>
    emptyField(value, 'offerPage.errorMessages.category'),
  subject: (value: string) =>
    emptyField(value, 'offerPage.errorMessages.subject'),
  info: (value: string) =>
    emptyField(
      value,
      'offerPage.errorMessages.description',
      textField(10, 1000)(value)
    )
}
