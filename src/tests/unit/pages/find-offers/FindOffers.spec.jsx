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
          description: 'Practice speaking',
          authorRole: 'tutor',
          author: {
            _id: 'author',
            firstName: 'Jennifer',
            lastName: 'Wilson',
            averageRating: { tutor: 4.5 },
            totalReviews: { tutor: 8 }
          },
          subject: { name: 'English' },
          proficiencyLevel: ['Beginner', 'Advanced'],
          languages: ['Ukrainian'],
          price: 75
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
    const firstOffer = within(offers).getAllByRole('listitem')[0]
    expect(within(firstOffer).getByText('Practice speaking')).toBeVisible()
    expect(
      within(firstOffer).getByRole('link', { name: 'Jennifer Wilson' })
    ).toBeVisible()
    expect(within(firstOffer).getByText('4.5')).toBeVisible()
    expect(within(firstOffer).getByText('English')).toBeVisible()
    expect(within(firstOffer).getByText('75 common.uahSlashHour')).toBeVisible()

    await user.click(grid)
    expect(grid).toHaveAttribute('aria-pressed', 'true')
    expect(list).toHaveAttribute('aria-pressed', 'false')
    expect(offers).toHaveAttribute('data-view', 'grid')
    expect(within(offers).getAllByRole('listitem')).toHaveLength(2)
    expect(
      within(firstOffer).queryByText('Practice speaking')
    ).not.toBeInTheDocument()
    expect(within(firstOffer).getByText('75 common.uahSlashHour')).toBeVisible()

    await user.click(grid)
    expect(grid).toHaveAttribute('aria-pressed', 'true')
    await user.click(list)
    expect(offers).toHaveAttribute('data-view', 'list')
    expect(within(firstOffer).getByText('Practice speaking')).toBeVisible()
    expect(within(offers).getByText('English conversation')).toBeVisible()
    expect(within(offers).getByText('Math tutoring')).toBeVisible()
    expect(mockAxiosClient.history.get).toHaveLength(1)
  })
})
