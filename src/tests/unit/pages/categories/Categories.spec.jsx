import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'

import Categories from '~/pages/categories/Categories'
import { renderWithProviders } from '~tests/test-utils'

vi.mock('react-i18next', () => ({
  Trans: ({ i18nKey }) => i18nKey,
  useTranslation: () => ({ t: (key) => key })
}))

describe('Categories search', () => {
  beforeEach(() => {
    renderWithProviders(<Categories />)
  })

  it('shows matching mock categories after clicking Search', async () => {
    const user = userEvent.setup()
    const input = screen.getByRole('combobox')

    await user.type(input, 'math')
    expect(
      await screen.findByRole('option', { name: 'Mathematics' })
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'common.search' }))

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(screen.queryByText('Languages')).not.toBeInTheDocument()
  })

  it('shows matching mock categories after pressing Enter', async () => {
    const user = userEvent.setup()
    const input = screen.getByRole('combobox')

    await user.type(input, 'design')
    expect(
      await screen.findByRole('option', { name: 'Design' })
    ).toBeInTheDocument()
    await user.keyboard('{Enter}')

    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })
    expect(screen.queryByText('Languages')).not.toBeInTheDocument()
  })

  it('hides the request hint when search returns no categories', async () => {
    const user = userEvent.setup()
    const input = screen.getByRole('combobox')

    expect(screen.getByText('categoriesPage.searchHint')).toBeInTheDocument()

    await user.type(input, 'unknown category')
    await user.click(screen.getByRole('button', { name: 'common.search' }))

    expect(
      screen.queryByText('categoriesPage.searchHint')
    ).not.toBeInTheDocument()
    expect(
      screen.getByText('categoriesPage.noResultsDescription')
    ).toBeInTheDocument()
    const requestButton = screen.getByRole('button', {
      name: 'categoriesPage.requestNewCategory'
    })
    expect(requestButton).toBeInTheDocument()

    await user.click(requestButton)
    expect(
      await screen.findByText('categoriesPage.newSubject.title')
    ).toBeInTheDocument()
  })

  it('fills the input without searching when a suggestion is selected', async () => {
    const user = userEvent.setup()
    const input = screen.getByRole('combobox')

    await user.type(input, 'biology')
    await user.click(await screen.findByRole('option', { name: 'Biology' }))

    expect(input).toHaveValue('Biology')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(screen.getByText('Biology')).toBeInTheDocument()
    expect(screen.getByText('Languages')).toBeInTheDocument()
  })

  it('renders unique category cards and expands the list with View more', async () => {
    const user = userEvent.setup()

    expect(screen.getByText('Languages')).toBeInTheDocument()
    expect(screen.getByText('Astronomy')).toBeInTheDocument()
    expect(screen.queryByText('Physics')).not.toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: 'categoriesPage.viewMore' })
    )

    expect(screen.getByText('Physics')).toBeInTheDocument()
  })
})
