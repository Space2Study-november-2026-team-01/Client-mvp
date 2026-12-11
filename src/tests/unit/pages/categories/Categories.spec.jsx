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
    await user.click(screen.getByRole('button', { name: 'common.search' }))

    expect(
      await screen.findByRole('option', { name: 'Mathematics' })
    ).toBeInTheDocument()
    expect(screen.queryByText('Languages')).not.toBeInTheDocument()
  })

  it('shows matching mock categories after pressing Enter', async () => {
    const user = userEvent.setup()
    const input = screen.getByRole('combobox')

    await user.type(input, 'design')
    await user.keyboard('{Enter}')

    await waitFor(() => {
      expect(screen.getByRole('option', { name: 'Design' })).toBeInTheDocument()
    })
    expect(screen.queryByText('Languages')).not.toBeInTheDocument()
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
