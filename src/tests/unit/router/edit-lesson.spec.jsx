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
  vi.stubEnv('VITE_MOCK_LESSON_EDITING', 'true')
  mockAxiosClient.onGet('/resources-categories/names').reply(200, [])
})

afterEach(() => {
  mockAxiosClient.reset()
  vi.unstubAllEnvs()
})

describe('edit lesson', () => {
  it('loads the test lesson and simulates saving without a request', async () => {
    const user = userEvent.setup()
    renderRoutes('/my-resources/edit-lesson/test-lesson')

    const title = await screen.findByLabelText(
      'lesson.labels.title',
      {},
      { timeout: 10000 }
    )
    await waitFor(() => expect(title).toHaveValue('Introduction to algebra'))
    expect(screen.getByLabelText('lesson.labels.description')).toHaveValue(
      'Learn the fundamentals of algebra.'
    )
    await user.clear(title)
    await user.type(title, 'Edited title')
    await user.click(screen.getByRole('button', { name: 'common.save' }))

    expect(await screen.findByText('lesson.mockNotSaved')).toBeVisible()
    expect(
      await screen.findByRole('link', { name: 'button.newLesson' })
    ).toBeVisible()
    expect(mockAxiosClient.history.patch).toHaveLength(0)
    expect(
      mockAxiosClient.history.get.some(
        (request) => request.url === '/lessons/test-lesson'
      )
    ).toBe(false)
  })

  it('discards changes on cancel', async () => {
    const user = userEvent.setup()
    renderRoutes('/my-resources/edit-lesson/test-lesson')

    const title = await screen.findByLabelText(
      'lesson.labels.title',
      {},
      { timeout: 10000 }
    )
    await waitFor(() => expect(title).toHaveValue('Introduction to algebra'))
    await user.clear(title)
    await user.type(title, 'Unsaved title')
    await user.click(screen.getByRole('link', { name: 'common.cancel' }))

    expect(
      await screen.findByRole('link', { name: 'button.newLesson' })
    ).toBeVisible()
    expect(mockAxiosClient.history.patch).toHaveLength(0)
  })

  it('does not open a different lesson as the test fixture', async () => {
    renderRoutes('/my-resources/edit-lesson/missing-lesson')

    expect(
      await screen.findByText('lesson.loadError', {}, { timeout: 10000 })
    ).toBeVisible()
    expect(
      screen.queryByRole('button', { name: 'common.save' })
    ).not.toBeInTheDocument()
  })

  it('loads and updates the requested lesson through the API when mock is disabled', async () => {
    vi.stubEnv('VITE_MOCK_LESSON_EDITING', 'false')
    mockAxiosClient.onGet('/lessons/123').reply(200, {
      title: 'Original',
      description: 'Description',
      content: '',
      attachments: [],
      category: null
    })
    mockAxiosClient.onPatch('/lessons/123').reply(200, {})
    const user = userEvent.setup()
    renderRoutes('/my-resources/edit-lesson/123')

    const title = await screen.findByLabelText('lesson.labels.title')
    await waitFor(() => expect(title).toHaveValue('Original'))
    await user.clear(title)
    await user.type(title, 'Updated')
    await user.click(screen.getByRole('button', { name: 'common.save' }))

    expect(await screen.findByText('lesson.successEditedLesson')).toBeVisible()
    expect(mockAxiosClient.history.patch).toHaveLength(1)
    expect(JSON.parse(mockAxiosClient.history.patch[0].data)).toMatchObject({
      title: 'Updated',
      description: 'Description'
    })
  })

  it('shows an error and does not allow saving if loading fails', async () => {
    vi.stubEnv('VITE_MOCK_LESSON_EDITING', 'false')
    mockAxiosClient.onGet('/lessons/123').networkError()
    renderRoutes('/my-resources/edit-lesson/123')

    expect(await screen.findByText('lesson.loadError')).toBeVisible()
    expect(
      screen.queryByRole('button', { name: 'common.save' })
    ).not.toBeInTheDocument()
  })

  it('keeps edits and reports a network error when updating fails', async () => {
    vi.stubEnv('VITE_MOCK_LESSON_EDITING', 'false')
    mockAxiosClient.onGet('/lessons/123').reply(200, {
      title: 'Original',
      description: 'Description',
      content: '',
      attachments: [],
      category: null
    })
    mockAxiosClient.onPatch('/lessons/123').networkError()
    const user = userEvent.setup()
    renderRoutes('/my-resources/edit-lesson/123')

    const title = await screen.findByLabelText('lesson.labels.title')
    await waitFor(() => expect(title).toHaveValue('Original'))
    await user.clear(title)
    await user.type(title, 'Updated')
    await user.click(screen.getByRole('button', { name: 'common.save' }))

    expect(await screen.findByText('errors.UNKNOWN_ERROR')).toBeVisible()
    expect(title).toHaveValue('Updated')
  })
})
