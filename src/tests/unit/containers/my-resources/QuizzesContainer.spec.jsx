import { act, fireEvent, screen, waitFor, within } from '@testing-library/react'
import mediaQuery from 'css-mediaquery'

import QuizzesContainer from '~/containers/my-resources/quizzes-container/QuizzesContainer'
import {
  createMockQuizzesService,
  mockQuizzes
} from '~/containers/my-resources/quizzes-container/quizzes.mock'

import i18n from '~/plugins/i18n'
import { URLs } from '~/constants/request'
import { ResourceService } from '~/services/resource-service'
import { mockAxiosClient, renderWithProviders } from '~tests/test-utils'

vi.mock('react-i18next', () => ({
  initReactI18next: { type: '3rdParty', init: vi.fn() },
  useTranslation: () => ({
    t: (key, options) =>
      typeof options?.count === 'number' ? `${options.count} ${key}` : key
  })
}))

vi.mock('simplebar-react', () => ({
  default: function MockedSimpleBar({ children }) {
    return <div>{children}</div>
  }
}))

const quizMock = mockQuizzes[0]

const hasHiddenArrowRule = (icon) =>
  [...document.styleSheets]
    .flatMap((sheet) => [...sheet.cssRules])
    .some(
      (rule) =>
        rule.selectorText?.includes('.Mui-disabled') &&
        rule.style?.getPropertyValue('display') === 'none' &&
        icon.matches(rule.selectorText)
    )

const hasVisibleArrowRule = (icon) =>
  [...document.styleSheets]
    .flatMap((sheet) => [...sheet.cssRules])
    .some(
      (rule) =>
        rule.selectorText?.includes('.MuiTableSortLabel-icon') &&
        rule.style?.getPropertyValue('opacity') === '1' &&
        rule.selectorText
          .split(',')
          .some(
            (selector) =>
              !selector.includes(':hover') &&
              !selector.includes('.Mui-active') &&
              icon.matches(selector)
          )
    )

const hasResponsiveStyle = (element, width, properties, pseudo = '') => {
  const applicableRules = (rules) =>
    [...rules].flatMap((rule) => {
      if (!rule.cssRules) return [rule]
      if (rule.media && !mediaQuery.match(rule.conditionText, { width })) {
        return []
      }
      return applicableRules(rule.cssRules)
    })

  return [...document.styleSheets]
    .flatMap((sheet) => applicableRules(sheet.cssRules))
    .some(
      (rule) =>
        rule.selectorText &&
        Object.entries(properties).every(
          ([name, value]) => rule.style?.getPropertyValue(name) === value
        ) &&
        rule.selectorText.split(',').some((value) => {
          const selector = value.trim()
          if (pseudo && !selector.endsWith(pseudo)) return false
          if (!pseudo && (selector.includes('::') || selector.includes(':-'))) {
            return false
          }
          return element.matches(
            pseudo ? selector.slice(0, -pseudo.length) : selector
          )
        })
    )
}

describe('QuizzesContainer test', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.unstubAllGlobals()
    mockAxiosClient.reset()
  })

  it('renders the quizzes table without the separately tasked add button', async () => {
    renderWithProviders(<QuizzesContainer />)

    expect(
      await screen.findByText('myResourcesPage.quizzes.title')
    ).toBeInTheDocument()
    expect(
      await screen.findByText('myResourcesPage.quizzes.action')
    ).toBeInTheDocument()
    expect(
      await screen.findByText('myResourcesPage.categories.category:')
    ).toBeInTheDocument()
    const sortLabels = screen.getAllByTestId('tableSortLabel')
    expect(sortLabels[0]).not.toHaveClass('Mui-active')
    expect(sortLabels[0].querySelector('.MuiTableSortLabel-icon')).toHaveStyle({
      opacity: '0'
    })
    expect(sortLabels[3]).toHaveClass('Mui-active')
    expect(sortLabels[3].querySelector('.MuiTableSortLabel-icon')).toHaveClass(
      'MuiTableSortLabel-iconDirectionDesc'
    )
    expect(
      screen.queryByText('myResourcesPage.quizzes.addBtn')
    ).not.toBeInTheDocument()
    expect(await screen.findByText(quizMock.title)).toBeInTheDocument()
    expect(
      screen.getAllByRole('columnheader').map((header) => header.textContent)
    ).toEqual([
      'myResourcesPage.quizzes.title',
      'myResourcesPage.quizzes.questions',
      'myResourcesPage.categories.category',
      'myResourcesPage.quizzes.updated',
      'myResourcesPage.quizzes.action'
    ])
    expect(
      within(screen.getByText(quizMock.title).closest('tr')).getByText(
        '0 myResourcesPage.quizzes.questionCount'
      )
    ).toBeInTheDocument()
    for (const quiz of mockQuizzes) {
      const row = screen.getByText(quiz.title).closest('tr')
      expect(within(row).getByTestId('NoteAltOutlinedIcon')).toBeInTheDocument()
    }
    expect(screen.getAllByText('Category')).toHaveLength(mockQuizzes.length)
  })

  it('uses the desktop design dimensions for the category filter and search', async () => {
    renderWithProviders(<QuizzesContainer />)
    await screen.findByText(quizMock.title)

    const filter = screen
      .getByText('myResourcesPage.categories.category:')
      .closest('#menu-filter')
    const search = screen
      .getByPlaceholderText('myResourcesPage.quizzes.searchPlaceholder')
      .closest('.MuiInputBase-root').parentElement
    const row = filter.parentElement

    expect(hasResponsiveStyle(row, 1200, { 'column-gap': '24px' })).toBe(true)
    expect(hasResponsiveStyle(row, 1200, { 'align-items': 'center' })).toBe(
      true
    )
    expect(hasResponsiveStyle(filter, 1200, { height: '36px' })).toBe(true)
    expect(
      hasResponsiveStyle(search, 1200, {
        width: '285px',
        height: '48px',
        flex: '0 0 285px'
      })
    ).toBe(true)
    expect(hasResponsiveStyle(row, 899, { 'column-gap': '16px' })).toBe(true)
    expect(hasResponsiveStyle(search, 899, { width: '230px' })).toBe(true)
    expect(hasResponsiveStyle(search, 899, { height: '48px' })).toBe(false)
  })

  it('applies the desktop design to the category and search controls', async () => {
    renderWithProviders(<QuizzesContainer />)
    await screen.findByText(quizMock.title)

    const label = screen.getByText('myResourcesPage.categories.category:')
    const filter = label.closest('#menu-filter')
    const selection = within(filter).getByText('cooperationsPage.tabs.all')
    const arrow = within(filter).getByRole('button')
    const input = screen.getByPlaceholderText(
      'myResourcesPage.quizzes.searchPlaceholder'
    )
    const inputBase = input.closest('.MuiInputBase-root')
    const search = inputBase.parentElement

    expect(hasResponsiveStyle(label, 1200, { color: '#37474f' })).toBe(true)
    expect(
      hasResponsiveStyle(selection, 1200, {
        'font-size': '14px',
        'font-weight': '500',
        'line-height': '20px',
        'letter-spacing': '0.1px',
        color: '#263238',
        'max-width': '208px'
      })
    ).toBe(true)
    expect(hasResponsiveStyle(arrow, 1200, { 'margin-left': '4px' })).toBe(true)
    expect(
      hasResponsiveStyle(search, 1200, {
        'border-color': '#b0bec5',
        'border-radius': '4px',
        'padding-left': '12px',
        'padding-right': '12px'
      })
    ).toBe(true)
    expect(
      hasResponsiveStyle(inputBase, 1200, { gap: '8px', 'line-height': '24px' })
    ).toBe(true)
    expect(hasResponsiveStyle(input, 1200, { height: '24px' })).toBe(true)
    expect(
      hasResponsiveStyle(
        input,
        1200,
        { color: '#607d8b', opacity: '1' },
        '::placeholder'
      )
    ).toBe(true)
    expect(hasResponsiveStyle(selection, 899, { 'max-width': '208px' })).toBe(
      false
    )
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
        screen.getByText('myResourcesPage.quizzes.title')
      ).toBeInTheDocument()
      expect(
        screen.queryByText('myResourcesPage.quizzes.questions')
      ).not.toBeInTheDocument()
      expect(
        screen.queryByText('myResourcesPage.quizzes.updated')
      ).not.toBeInTheDocument()
      expect(screen.getByText(quizMock.title)).toBeInTheDocument()
      expect(
        hasHiddenArrowRule(
          screen
            .getByText('myResourcesPage.categories.category')
            .querySelector('.MuiTableSortLabel-icon')
        )
      ).toBe(true)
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
        screen.getByText('myResourcesPage.quizzes.title')
      ).toBeInTheDocument()
      expect(
        screen.getByText('myResourcesPage.quizzes.action')
      ).toBeInTheDocument()
      expect(
        hasHiddenArrowRule(
          screen
            .getByText('myResourcesPage.quizzes.title')
            .querySelector('.MuiTableSortLabel-icon')
        )
      ).toBe(true)
      expect(screen.getAllByTestId('menu-icon')).toHaveLength(
        mockQuizzes.length
      )
      expect(screen.getAllByTestId('NoteAltOutlinedIcon')).toHaveLength(
        mockQuizzes.length
      )
      expect(screen.queryByText('Category')).not.toBeInTheDocument()
      expect(
        screen.queryByText('myResourcesPage.quizzes.questions')
      ).not.toBeInTheDocument()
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

  it('only allows sorting by last updates and shows its arrow', async () => {
    const service = createMockQuizzesService()
    const getQuizzes = vi.spyOn(service, 'getQuizzes')
    renderWithProviders(<QuizzesContainer service={service} />)
    await screen.findByText(quizMock.title)

    const getIcon = (label) =>
      screen.getByText(label).querySelector('.MuiTableSortLabel-icon')

    expect(hasHiddenArrowRule(getIcon('myResourcesPage.quizzes.title'))).toBe(
      true
    )
    expect(
      hasHiddenArrowRule(getIcon('myResourcesPage.categories.category'))
    ).toBe(true)
    const updatedHeader = screen.getByText('myResourcesPage.quizzes.updated')
    expect(updatedHeader).toHaveClass('Mui-active')
    expect(getIcon('myResourcesPage.quizzes.updated')).toHaveClass(
      'MuiTableSortLabel-iconDirectionDesc'
    )
    expect(
      hasVisibleArrowRule(getIcon('myResourcesPage.quizzes.updated'))
    ).toBe(true)

    getQuizzes.mockClear()
    for (const label of [
      'myResourcesPage.quizzes.title',
      'myResourcesPage.categories.category'
    ]) {
      const header = screen.getByText(label)
      expect(header).toHaveAttribute('aria-disabled', 'true')
      fireEvent.click(header)
    }
    expect(getQuizzes).not.toHaveBeenCalled()
    expect(updatedHeader).toHaveClass('Mui-active')

    fireEvent.click(updatedHeader)
    await waitFor(() =>
      expect(getQuizzes).toHaveBeenLastCalledWith(
        expect.objectContaining({
          sort: { orderBy: 'updatedAt', order: 'asc' }
        })
      )
    )
    expect(
      (
        await screen.findByText('myResourcesPage.quizzes.updated')
      ).querySelector('.MuiTableSortLabel-icon')
    ).toHaveClass('MuiTableSortLabel-iconDirectionAsc')
    expect(
      hasVisibleArrowRule(getIcon('myResourcesPage.quizzes.updated'))
    ).toBe(true)
  })

  it('applies the quiz-specific header styling', async () => {
    renderWithProviders(<QuizzesContainer />)

    const header = (
      await screen.findByText('myResourcesPage.quizzes.title')
    ).closest('th')

    expect(header).toHaveStyle({
      backgroundColor: '#CFD8DC',
      borderTopLeftRadius: '8px'
    })
  })

  it('applies the quiz row styling to data rows, not the table header', async () => {
    renderWithProviders(<QuizzesContainer />)

    const row = (await screen.findByText(quizMock.title)).closest('tr')
    const header = screen
      .getByText('myResourcesPage.quizzes.title')
      .closest('th')

    const rowColor = row.matches(':hover') ? '#ECEFF1' : '#FCFCFC'

    const offWhiteRules = [...document.styleSheets]
      .flatMap((sheet) => [...sheet.cssRules])
      .filter(
        (rule) =>
          rule.selectorText &&
          !rule.selectorText.includes(':hover') &&
          rule.style?.getPropertyValue('background-color').toLowerCase() ===
            '#fcfcfc'
      )
    expect(offWhiteRules.some((rule) => row.matches(rule.selectorText))).toBe(
      true
    )
    expect(
      offWhiteRules.some((rule) => row.cells[0].matches(rule.selectorText))
    ).toBe(true)

    expect(row).toHaveStyle({ height: '72px', backgroundColor: rowColor })
    for (const cell of within(row).getAllByRole('cell')) {
      expect(cell).toHaveStyle({ backgroundColor: rowColor })
    }
    expect(header).toHaveStyle({ backgroundColor: '#CFD8DC' })
  })

  it('highlights the disabled delete action without deleting a quiz', async () => {
    renderWithProviders(<QuizzesContainer />)

    const row = (await screen.findByText(quizMock.title)).closest('tr')
    fireEvent.click(row.querySelector('[data-testid="menu-icon"]'))

    expect(await screen.findByText('common.edit')).toBeInTheDocument()
    const deleteAction = screen.getByRole('menuitem', { name: 'common.delete' })
    expect(deleteAction).toHaveAttribute('aria-disabled', 'true')
    expect(deleteAction).toHaveStyle({
      color: '#000000',
      opacity: '1',
      cursor: 'pointer',
      pointerEvents: 'auto'
    })
    const hoverRules = [...document.styleSheets]
      .flatMap((sheet) => [...sheet.cssRules])
      .filter(
        (rule) =>
          rule.selectorText?.includes('.Mui-disabled:hover') &&
          deleteAction.matches(rule.selectorText.replace(':hover', '')) &&
          rule.style?.getPropertyValue('background-color').toLowerCase() ===
            '#eceff1'
      )
    expect(hoverRules.length).toBeGreaterThan(0)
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

  it('displays the number of questions returned for each quiz', async () => {
    mockAxiosClient.onGet(URLs.resources.quizzes.get).reply(200, {
      count: 2,
      items: [
        quizMock,
        {
          ...mockQuizzes[1],
          items: [{ _id: 'question-1' }, { _id: 'question-2' }]
        }
      ]
    })

    renderWithProviders(<QuizzesContainer service={ResourceService} />)

    const row = (await screen.findByText(mockQuizzes[1].title)).closest('tr')
    expect(
      within(row).getByText('2 myResourcesPage.quizzes.questionCount')
    ).toBeInTheDocument()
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
            params.sort.orderBy === 'updatedAt' &&
            params.sort.order === 'desc'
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

it('formats question counts in English and Ukrainian', async () => {
  const NativePluralRules = Intl.PluralRules
  const pluralRules = vi
    .spyOn(Intl, 'PluralRules')
    .mockImplementation(
      (locale, options) =>
        new NativePluralRules(locale === 'ua' ? 'en' : locale, options)
    )

  try {
    await i18n.changeLanguage('en')
    expect(i18n.t('myResourcesPage.quizzes.questionCount', { count: 0 })).toBe(
      '0 Questions'
    )
    expect(i18n.t('myResourcesPage.quizzes.questionCount', { count: 1 })).toBe(
      '1 Question'
    )
    expect(
      i18n.t('myResourcesPage.quizzes.questionCount', { count: 5, lng: 'ua' })
    ).toBe('5 запитань')

    await i18n.changeLanguage('ua')
    expect(i18n.language).toBe('ua')
    expect(i18n.t('myResourcesPage.quizzes.title')).toBe('Назва')
    for (const [count, expected] of [
      [0, '0 запитань'],
      [1, '1 запитання'],
      [2, '2 запитання'],
      [5, '5 запитань'],
      [11, '11 запитань'],
      [21, '21 запитання'],
      [22, '22 запитання'],
      [25, '25 запитань']
    ]) {
      expect(i18n.t('myResourcesPage.quizzes.questionCount', { count })).toBe(
        expected
      )
    }
  } finally {
    pluralRules.mockRestore()
    await i18n.changeLanguage('en')
  }
})
