import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import FindOffers from '~/pages/find-offers/FindOffers'
import { URLs } from '~/constants/request'
import { mockAxiosClient, renderWithProviders } from '~tests/test-utils'

describe('FindOffers view switcher', () => {
  afterEach(() => mockAxiosClient.reset())

  it('switches the same offers between list and grid without fetching again', async () => {
    mockAxiosClient.onGet(URLs.offers.get).reply(200, {
      count: 2,
      items: [
        {
          _id: 'first',
          title: 'English conversation',
          description: 'Practice speaking'
        },
        {
          _id: 'second',
          title: 'Math tutoring',
          description: 'Prepare for exams'
        }
      ]
    })
    const user = userEvent.setup()
    renderWithProviders(<FindOffers />)

    const offers = await screen.findByRole('list', {
      name: 'findOffers.titleWithDescription.title'
    })
    const list = screen.getByRole('button', {
      name: 'findOffers.viewSwitcher.list'
    })
    const grid = screen.getByRole('button', {
      name: 'findOffers.viewSwitcher.grid'
    })

    expect(list).toHaveAttribute('aria-pressed', 'true')
    expect(offers).toHaveAttribute('data-view', 'list')

    await user.click(grid)
    expect(grid).toHaveAttribute('aria-pressed', 'true')
    expect(list).toHaveAttribute('aria-pressed', 'false')
    expect(offers).toHaveAttribute('data-view', 'grid')
    expect(within(offers).getAllByRole('listitem')).toHaveLength(2)

    await user.click(grid)
    expect(grid).toHaveAttribute('aria-pressed', 'true')
    await user.click(list)
    expect(offers).toHaveAttribute('data-view', 'list')
    expect(within(offers).getByText('English conversation')).toBeVisible()
    expect(within(offers).getByText('Math tutoring')).toBeVisible()
    expect(mockAxiosClient.history.get).toHaveLength(1)
  })
})
