import { act, fireEvent, screen, waitFor, within } from '@testing-library/react'
import mediaQuery from 'css-mediaquery'

import QuizzesContainer from '~/containers/my-resources/quizzes-container/QuizzesContainer'
import { mockQuizzes } from '~/containers/my-resources/quizzes-container/quizzes.mock'

import { URLs } from '~/constants/request'
import { ResourceService } from '~/services/resource-service'
import { mockAxiosClient, renderWithProviders } from '~tests/test-utils'

vi.mock('simplebar-react', () => ({
  default: function MockedSimpleBar({ children }) {
    return <div>{children}</div>
  }
}))

const quizMock = mockQuizzes[0]

describe('QuizzesContainer test', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.unstubAllGlobals()
    mockAxiosClient.reset()
  })

  it('renders the quizzes table without the separately tasked add button', async () => {
    renderWithProviders(<QuizzesContainer />)

    expect(
      await screen.findByText('myResourcesPage.quizzes.attachmentName')
    ).toBeInTheDocument()
    expect(
      await screen.findByText('myResourcesPage.quizzes.action')
    ).toBeInTheDocument()
    expect(
      await screen.findByText('myResourcesPage.categories.category:')
    ).toBeInTheDocument()
    const sortLabels = screen.getAllByTestId('tableSortLabel')
    expect(sortLabels[0].querySelector('.MuiTableSortLabel-icon')).toHaveClass(
      'MuiTableSortLabel-iconDirectionDesc'
    )
    expect(sortLabels[2].querySelector('.MuiTableSortLabel-icon')).toHaveClass(
      'MuiTableSortLabel-iconDirectionAsc'
    )
    expect(
      screen.queryByText('myResourcesPage.quizzes.addBtn')
    ).not.toBeInTheDocument()
    expect(await screen.findByText(quizMock.title)).toBeInTheDocument()
    expect(screen.getAllByText('Category')).toHaveLength(mockQuizzes.length)
  })

  it.each([600, 768, 899])(
    'shows the tablet columns at %ipx',
    async (width) => {
      vi.stubGlobal('matchMedia', (query) => ({
        matches: mediaQuery.match(query, { width }),
        addListener: vi.fn(),
        removeListener: vi.fn()
      }))
      renderWithProviders(<QuizzesContainer />)
      await screen.findByText(quizMock.title)

      expect(screen.getAllByRole('columnheader')).toHaveLength(3)
      expect(
        screen.getByText('myResourcesPage.quizzes.attachmentName')
      ).toBeInTheDocument()
      expect(
        screen.queryByText('myResourcesPage.quizzes.updated')
      ).not.toBeInTheDocument()
      expect(screen.getByText(quizMock.title)).toBeInTheDocument()
      const filter = screen
        .getByText('myResourcesPage.categories.category:')
        .closest('#menu-filter')
      const search = screen.getByPlaceholderText(
        'myResourcesPage.quizzes.searchPlaceholder'
      )
      expect(
        filter.compareDocumentPosition(search) &
          Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy()
    }
  )

  it.each([320, 375, 599])(
    'shows only title and actions on mobile at %ipx',
    async (width) => {
      vi.stubGlobal('matchMedia', (query) => ({
        matches: mediaQuery.match(query, { width }),
        addListener: vi.fn(),
        removeListener: vi.fn()
      }))
      renderWithProviders(<QuizzesContainer />)
      await screen.findByText(quizMock.title)

      expect(screen.getAllByRole('columnheader')).toHaveLength(2)
      expect(
        screen.getByText('myResourcesPage.quizzes.attachmentName')
      ).toBeInTheDocument()
      expect(
        screen.getByText('myResourcesPage.quizzes.action')
      ).toBeInTheDocument()
      expect(screen.getAllByTestId('menu-icon')).toHaveLength(
        mockQuizzes.length
      )
      expect(screen.queryByText('Category')).not.toBeInTheDocument()
      expect(
        screen.queryByText('myResourcesPage.quizzes.updated')
      ).not.toBeInTheDocument()
      expect(screen.getByText(quizMock.title)).toHaveStyle({
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      })

      const filter = screen
        .getByText('myResourcesPage.categories.category:')
        .closest('#menu-filter')
      const search = screen.getByPlaceholderText(
        'myResourcesPage.quizzes.searchPlaceholder'
      )
      expect(
        search.compareDocumentPosition(filter) &
          Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy()
    }
  )

  it('filters the demo quizzes by the entered title', async () => {
    renderWithProviders(<QuizzesContainer />)

    const searchInput = await screen.findByPlaceholderText(
      'myResourcesPage.quizzes.searchPlaceholder'
    )
    fireEvent.change(searchInput, { target: { value: 'Basic Knowledge' } })

    await waitFor(
      () => {
        expect(screen.getByText(quizMock.title)).toBeInTheDocument()
        expect(screen.queryByText(mockQuizzes[1].title)).not.toBeInTheDocument()
      },
      { timeout: 3000 }
    )
  })

  it('applies the quiz-specific header styling', async () => {
    renderWithProviders(<QuizzesContainer />)

    const header = (
      await screen.findByText('myResourcesPage.quizzes.attachmentName')
    ).closest('th')

    expect(header).toHaveStyle({
      backgroundColor: '#CFD8DC',
      borderTopLeftRadius: '8px'
    })
  })

  it('shows deletion as disabled in the quiz actions menu', async () => {
    renderWithProviders(<QuizzesContainer />)

    const row = (await screen.findByText(quizMock.title)).closest('tr')
    fireEvent.click(row.querySelector('[data-testid="menu-icon"]'))

    expect(await screen.findByText('common.edit')).toBeInTheDocument()
    const deleteAction = screen.getByRole('menuitem', { name: 'common.delete' })
    expect(deleteAction).toHaveAttribute('aria-disabled', 'true')
    expect(deleteAction).toHaveStyle({ color: '#000000', opacity: '1' })
    fireEvent.click(deleteAction)
    expect(screen.queryByText('common.yes')).not.toBeInTheDocument()
    expect(screen.getByText(quizMock.title)).toBeInTheDocument()
    expect(mockAxiosClient.history.delete).toHaveLength(0)
  })
})

describe('QuizzesContainer service integration', () => {
  beforeEach(() => {
    mockAxiosClient
      .onGet(URLs.resources.resourcesCategories.getNames)
      .reply(200, [{ _id: 'mock-category', name: 'Category' }])
  })

  afterEach(() => {
    vi.clearAllMocks()
    mockAxiosClient.reset()
  })

  it('loads and searches quizzes through ResourceService', async () => {
    mockAxiosClient.onGet(URLs.resources.quizzes.get).reply((config) => {
      const items = mockQuizzes.filter((quiz) =>
        quiz.title.toLowerCase().includes(config.params.title.toLowerCase())
      )
      return [200, { count: items.length, items }]
    })

    renderWithProviders(<QuizzesContainer service={ResourceService} />)
    await screen.findByText(quizMock.title)

    fireEvent.change(
      screen.getByPlaceholderText('myResourcesPage.quizzes.searchPlaceholder'),
      { target: { value: 'Basic Knowledge' } }
    )

    await waitFor(() => {
      expect(
        mockAxiosClient.history.get.some(
          ({ url, params }) =>
            url === URLs.resources.quizzes.get &&
            params.title === 'Basic Knowledge' &&
            params.skip === 0 &&
            params.sort.orderBy === 'title'
        )
      ).toBe(true)
    })
    expect(await screen.findByText(quizMock.title)).toBeInTheDocument()
    expect(screen.queryByText(mockQuizzes[1].title)).not.toBeInTheDocument()
  })

  it('passes the selected category to ResourceService', async () => {
    mockAxiosClient
      .onGet(URLs.resources.quizzes.get)
      .reply(200, { count: 1, items: [quizMock] })

    renderWithProviders(<QuizzesContainer service={ResourceService} />)
    await screen.findByText(quizMock.title)

    const filter = screen
      .getByText('myResourcesPage.categories.category:')
      .closest('#menu-filter')
    fireEvent.click(within(filter).getByRole('button'))
    fireEvent.click(await screen.findByRole('menuitem', { name: /Category/ }))

    await waitFor(() => {
      expect(
        mockAxiosClient.history.get.some(
          ({ url, params }) =>
            url === URLs.resources.quizzes.get &&
            params.categories.includes('mock-category')
        )
      ).toBe(true)
    })
  })

  it('uses the latest category when a pending search runs', async () => {
    mockAxiosClient
      .onGet(URLs.resources.quizzes.get)
      .reply(200, { count: 1, items: [quizMock] })

    renderWithProviders(<QuizzesContainer service={ResourceService} />)
    await screen.findByText(quizMock.title)

    fireEvent.change(
      screen.getByPlaceholderText('myResourcesPage.quizzes.searchPlaceholder'),
      { target: { value: 'Basic Knowledge' } }
    )
    const filter = screen
      .getByText('myResourcesPage.categories.category:')
      .closest('#menu-filter')
    fireEvent.click(within(filter).getByRole('button'))
    fireEvent.click(await screen.findByRole('menuitem', { name: /Category/ }))

    await waitFor(() => {
      expect(
        mockAxiosClient.history.get.some(
          ({ url, params }) =>
            url === URLs.resources.quizzes.get &&
            params.title === 'Basic Knowledge' &&
            params.categories.includes('mock-category')
        )
      ).toBe(true)
    })
  })

  it('does not restore a search cleared before the debounce expires', async () => {
    mockAxiosClient
      .onGet(URLs.resources.quizzes.get)
      .reply(200, { count: 1, items: [quizMock] })

    renderWithProviders(<QuizzesContainer service={ResourceService} />)
    await screen.findByText(quizMock.title)

    fireEvent.change(
      screen.getByPlaceholderText('myResourcesPage.quizzes.searchPlaceholder'),
      { target: { value: 'Basic Knowledge' } }
    )
    fireEvent.click(screen.getByTestId('clearIcon'))
    await act(() => new Promise((resolve) => setTimeout(resolve, 650)))

    expect(
      mockAxiosClient.history.get.some(
        ({ url, params }) =>
          url === URLs.resources.quizzes.get &&
          params.title === 'Basic Knowledge'
      )
    ).toBe(false)
  })

  it('shows an error when loading fails', async () => {
    mockAxiosClient.onGet(URLs.resources.quizzes.get).networkError()

    renderWithProviders(<QuizzesContainer service={ResourceService} />)

    expect(await screen.findByText('errors.UNKNOWN_ERROR')).toBeInTheDocument()
  })
})
