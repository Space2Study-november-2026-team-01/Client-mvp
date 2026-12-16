import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'

import { URLs } from '~/constants/request'
import FindOffers from '~/pages/find-offers/FindOffers'
import { authRoutes } from '~/router/constants/authRoutes'
import { mockAxiosClient, renderWithProviders } from '~tests/test-utils'

describe('Popular categories on Find Offers', () => {
  afterEach(() => mockAxiosClient.reset())

  const renderFindOffers = () =>
    renderWithProviders(
      <Routes>
        <Route element={<FindOffers />} path={authRoutes.findOffers.path} />
        <Route
          element={<h1>Categories destination</h1>}
          path={authRoutes.categories.path}
        />
      </Routes>,
      {
        initialEntries: authRoutes.findOffers.path,
        preloadedState: { appMain: { userRole: 'student' } }
      }
    )

  it('uses real categories ordered by available tutor offers and links to categories', async () => {
    mockAxiosClient.onGet(URLs.categories.get).reply(200, {
      count: 2,
      items: [
        {
          _id: 'math',
          name: 'Mathematics',
          totalOffers: { tutor: 2, student: 15 }
        },
        {
          _id: 'lang',
          name: 'Languages',
          totalOffers: { tutor: 8, student: 0 }
        }
      ]
    })
    const user = userEvent.setup()
    renderFindOffers()

    const block = within(
      screen.getByRole('region', { name: 'common.popularCategories' })
    )
    const links = await block.findAllByRole('link', {
      name: /Mathematics|Languages/
    })
    expect(links[0]).toHaveTextContent('Languages')
    expect(links[1]).toHaveTextContent('Mathematics')
    expect(links[0]).toHaveAttribute('href', authRoutes.categories.path)

    await user.click(links[0])
    expect(
      screen.getByRole('heading', { name: 'Categories destination' })
    ).toBeVisible()
  })

  it('keeps nine category links and the view-all action when the catalog is unavailable', async () => {
    mockAxiosClient.onGet(URLs.categories.get).reply(404)
    const user = userEvent.setup()
    renderFindOffers()

    const block = within(
      screen.getByRole('region', { name: 'common.popularCategories' })
    )
    const firstCard = await block.findByRole('link', {
      name: 'findOffers.popularCategories.names.languages'
    })
    expect(firstCard).toHaveAttribute('href', authRoutes.categories.path)
    expect(block.getAllByRole('link')).toHaveLength(10)
    expect(
      block.queryByText('findOffers.popularCategories.offerCount')
    ).not.toBeInTheDocument()

    await user.click(
      block.getByRole('link', { name: 'findOffers.popularCategories.viewAll' })
    )
    expect(
      screen.getByRole('heading', { name: 'Categories destination' })
    ).toBeVisible()
  })
})
