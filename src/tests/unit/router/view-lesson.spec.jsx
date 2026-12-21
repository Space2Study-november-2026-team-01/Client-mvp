import { Suspense } from 'react'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Routes } from 'react-router-dom'
import { vi } from 'vitest'

import { authRouter } from '~/router/routes/authRouter'
import { mockAxiosClient, renderWithProviders } from '~tests/test-utils'

vi.mock('~/components/file-editor/FileEditor', () => ({
  default: () => <div data-testid='file-editor' />
}))

const renderRoutes = (initialEntries) =>
  renderWithProviders(
    <Suspense fallback={<div>Loading</div>}>
      <Routes>{authRouter}</Routes>
    </Suspense>,
    {
      initialEntries,
      preloadedState: { appMain: { userRole: 'tutor' } }
    }
  )

beforeEach(() => {
  vi.stubEnv('VITE_MOCK_LESSON_DELETION', 'true')
  vi.stubEnv('VITE_MOCK_LESSON_VIEW', 'true')
  vi.stubEnv('VITE_MOCK_LESSON_EDITING', 'true')
  mockAxiosClient.onGet('/resources-categories/names').reply(200, [])
})

afterEach(() => {
  mockAxiosClient.reset()
  vi.unstubAllEnvs()
})

describe('view lesson', () => {
  it.each([
    [
      'Introduction to algebra',
      'Learn the fundamentals of algebra.',
      'mock-lesson-1'
    ],
    [
      'Introduction to geometry',
      'Learn the fundamentals of geometry.',
      'mock-lesson-2'
    ]
  ])(
    'opens %s and navigates to its edit form',
    async (title, description, id) => {
      const user = userEvent.setup()
      renderRoutes('/my-resources')

      await user.click(
        await screen.findByRole('link', { name: title }, { timeout: 10000 })
      )
      expect(await screen.findByText(description)).toBeVisible()
      const editLink = screen.getByRole('link', { name: title })
      expect(editLink).toHaveAttribute(
        'href',
        `/my-resources/edit-lesson/${id}`
      )
      await user.click(editLink)

      const titleInput = await screen.findByLabelText(
        'lesson.labels.title',
        {},
        { timeout: 10000 }
      )
      await waitFor(() => expect(titleInput).toHaveValue(title))
      expect(screen.getByLabelText('lesson.labels.description')).toHaveValue(
        description
      )
      expect(
        mockAxiosClient.history.get.some(
          (request) => request.url === `/lessons/${id}`
        )
      ).toBe(false)
    }
  )

  it('reports an unknown mock lesson', async () => {
    renderRoutes('/my-resources/lesson/missing')
    expect(await screen.findByText('lesson.loadError')).toBeVisible()
  })

  it('loads the requested lesson from the API when mock viewing is disabled', async () => {
    vi.stubEnv('VITE_MOCK_LESSON_VIEW', 'false')
    mockAxiosClient.onGet('/lessons/123').reply(200, {
      title: 'API lesson',
      description: 'API description',
      content: '',
      attachments: [],
      category: null
    })
    renderRoutes('/my-resources/lesson/123')

    expect(await screen.findByText('API description')).toBeVisible()
    expect(screen.getByRole('link', { name: 'API lesson' })).toHaveAttribute(
      'href',
      '/my-resources/edit-lesson/123'
    )
    expect(
      mockAxiosClient.history.get.some(
        (request) => request.url === '/lessons/123'
      )
    ).toBe(true)
  })

  it('reports a network failure when loading a lesson', async () => {
    vi.stubEnv('VITE_MOCK_LESSON_VIEW', 'false')
    mockAxiosClient.onGet('/lessons/123').networkError()
    renderRoutes('/my-resources/lesson/123')

    expect(await screen.findByText('lesson.loadError')).toBeVisible()
  })
})
