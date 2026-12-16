import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import FindOffers from '~/pages/find-offers/FindOffers'
import { URLs } from '~/constants/request'
import { mockAxiosClient, renderWithProviders } from '~tests/test-utils'

describe('FindOffers view switcher', () => {
  afterEach(() => {
    mockAxiosClient.reset()
    localStorage.clear()
  })

  it.each([
    ['student', 'tutor', 'student'],
    ['tutor', 'student', 'tutor']
  ])(
    'starts with the opposite role for a %s and filters offers on toggle',
    async (userRole, initialRole, nextRole) => {
      mockAxiosClient.onGet(URLs.offers.get).reply(({ params }) => [
        200,
        {
          count: 1,
          items: [
            {
              _id: params.authorRole,
              authorRole: params.authorRole,
              title: `Result for ${params.authorRole}`
            }
          ]
        }
      ])
      const user = userEvent.setup()
      renderWithProviders(<FindOffers />, {
        preloadedState: { appMain: { userRole } }
      })

      expect(await screen.findByText(`Result for ${initialRole}`)).toBeVisible()
      const switcher = screen.getByRole('checkbox', {
        name: 'findOffers.topMenu.studentsRequests'
      })
      expect(switcher).toHaveProperty('checked', initialRole === 'student')

      await user.click(switcher)
      expect(await screen.findByText(`Result for ${nextRole}`)).toBeVisible()
      expect(
        screen.queryByText(`Result for ${initialRole}`)
      ).not.toBeInTheDocument()

      await user.click(switcher)
      expect(await screen.findByText(`Result for ${initialRole}`)).toBeVisible()
      expect(
        mockAxiosClient.history.get.map(({ params }) => [
          params.authorRole,
          params.skip
        ])
      ).toEqual([
        [initialRole, 0],
        [nextRole, 0],
        [initialRole, 0]
      ])
    }
  )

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
    const squareCard = within(within(offers).getAllByRole('listitem')[0])
    expect(squareCard.queryByText('Practice speaking')).not.toBeInTheDocument()
    expect(squareCard.getByText('75 common.uah')).toBeVisible()
    expect(squareCard.getByText(/^4[.,]5$/)).toBeVisible()
    expect(
      squareCard.getByText('tutorProfilePage.reviews.reviewsCount')
    ).toBeVisible()
    expect(squareCard.getByText('Ukrainian')).toBeVisible()
    expect(
      squareCard.getByRole('button', { name: 'common.labels.sendMessage' })
    ).toBeDisabled()

    const bookmark = squareCard.getByRole('button', {
      name: 'findOffers.squareCard.bookmark'
    })
    await user.click(bookmark)
    expect(bookmark).toHaveAttribute('aria-pressed', 'true')

    await user.click(
      squareCard.getByRole('button', { name: 'common.labels.viewDetails' })
    )
    const details = await screen.findByRole('dialog', {
      name: 'English conversation'
    })
    expect(within(details).getByText('Practice speaking')).toBeVisible()
    await user.click(
      within(details).getByRole('button', { name: 'Close dialog' })
    )
    await waitFor(() => expect(details).not.toBeInTheDocument())

    await user.click(grid)
    expect(grid).toHaveAttribute('aria-pressed', 'true')
    await user.click(list)
    expect(offers).toHaveAttribute('data-view', 'list')
    expect(within(offers).getByText('Practice speaking')).toBeVisible()
    expect(within(offers).getByText('English conversation')).toBeVisible()
    expect(within(offers).getByText('Math tutoring')).toBeVisible()
    await user.click(grid)
    const savedCard = within(within(offers).getAllByRole('listitem')[0])
    expect(
      savedCard.getByRole('button', { name: 'findOffers.squareCard.bookmark' })
    ).toHaveAttribute('aria-pressed', 'true')
    expect(mockAxiosClient.history.get).toHaveLength(1)
  })
})
