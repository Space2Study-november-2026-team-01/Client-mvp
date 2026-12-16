import { screen } from '@testing-library/react'
import { mockAxiosClient, renderWithProviders } from '~tests/test-utils'

import { URLs } from '~/constants/request'
import MyResources from '~/pages/my-resources/MyResources'

describe('MyResources', () => {
  afterEach(() => mockAxiosClient.reset())

  it('renders the lessons container as the initial tab', async () => {
    mockAxiosClient
      .onGet(URLs.resources.lessons.get)
      .reply(200, { count: 1, items: [] })
    renderWithProviders(<MyResources />)

    expect(
      await screen.findByText('myResourcesPage.lessons.emptyItems')
    ).toBeVisible()
    expect(screen.getByRole('link', { name: 'button.newLesson' })).toBeVisible()
    expect(screen.getByText('myResourcesPage.tabs.quizzes')).toBeVisible()
  })
})
