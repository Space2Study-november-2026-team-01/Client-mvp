import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '~tests/test-utils'

import MyResources from '~/pages/my-resources/MyResources'

describe('MyResources', () => {
  beforeEach(async () => {
    await waitFor(() => renderWithProviders(<MyResources />))
  })

  it('renders the component with tabs', () => {
    const tab1 = screen.getByText('myResourcesPage.tabs.quizzes')

    expect(tab1).toBeInTheDocument()
  })

  it('shows the new lesson link only on the lessons tab', async () => {
    const user = userEvent.setup()
    const link = screen.getByRole('link', { name: 'button.newLesson' })

    expect(link).toHaveAttribute('href', '/new-lesson')
    expect(link).toHaveStyle({ alignSelf: 'flex-start' })

    await user.click(screen.getByText('myResourcesPage.tabs.quizzes'))
    expect(
      screen.queryByRole('link', { name: 'button.newLesson' })
    ).not.toBeInTheDocument()

    await user.click(screen.getByText('myResourcesPage.tabs.lessons'))
    expect(screen.getByRole('link', { name: 'button.newLesson' })).toBeVisible()
  })
})
