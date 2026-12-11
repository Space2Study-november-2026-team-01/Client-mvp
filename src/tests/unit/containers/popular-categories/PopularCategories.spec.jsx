import { fireEvent, screen } from '@testing-library/react'
import { vi } from 'vitest'

import PopularCategories from '~/containers/popular-categories/PopularCategories'
import { UserRoleEnum } from '~/types'
import { renderWithProviders } from '~tests/test-utils'

const { useCategoriesNamesMock } = vi.hoisted(() => ({
  useCategoriesNamesMock: vi.fn()
}))

vi.mock('~/hooks/use-categories-names', () => ({
  default: useCategoriesNamesMock
}))

const categoryNames = [
  'Languages',
  'Mathematics',
  'Computer science',
  'Music',
  'Design',
  'History',
  'Biology',
  'Painting',
  'Finances',
  'Audit',
  'Chemistry',
  'Astronomy'
].map((name, index) => ({ _id: `category-${index}`, name }))

describe('PopularCategories', () => {
  beforeEach(() => {
    useCategoriesNamesMock.mockReturnValue({
      response: categoryNames,
      loading: false
    })
  })

  it('links category cards to the subjects page for that category', () => {
    renderWithProviders(
      <PopularCategories
        role={UserRoleEnum.Student}
        translationKey='studentHomePage'
      />
    )

    expect(screen.getByRole('link', { name: /Languages/ })).toHaveAttribute(
      'href',
      '/categories/subjects?categoryId=category-0'
    )
  })

  it('keeps cards linked while category ids are loading', () => {
    useCategoriesNamesMock.mockReturnValue({ response: [], loading: true })

    renderWithProviders(
      <PopularCategories
        role={UserRoleEnum.Student}
        translationKey='studentHomePage'
      />
    )

    expect(screen.getByRole('link', { name: /Languages/ })).toHaveAttribute(
      'href',
      '/categories/subjects?categoryName=Languages'
    )
  })

  it('shows more cards and hides the button after all cards are displayed', () => {
    renderWithProviders(
      <PopularCategories
        role={UserRoleEnum.Tutor}
        translationKey='tutorHomePage'
      />
    )

    expect(screen.queryByText('Biology')).not.toBeInTheDocument()
    fireEvent.click(
      screen.getByRole('button', {
        name: /tutorHomePage\.popularCategories\.viewMore/i
      })
    )

    expect(screen.getByText('Biology')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Biology/ })).toHaveTextContent(
      /234\s+categoriesPage\.offers/
    )
    expect(
      screen.queryByRole('button', {
        name: /tutorHomePage\.popularCategories\.viewMore/i
      })
    ).not.toBeInTheDocument()
  })
})
