import { Suspense } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Routes } from 'react-router-dom'
import { vi } from 'vitest'

import { authRouter } from '~/router/routes/authRouter'
import { mockAxiosClient, renderWithProviders } from '~tests/test-utils'

vi.mock('~/components/file-editor/FileEditor', () => ({
  default: () => <div data-testid='file-editor' />
}))
beforeEach(() => {
  vi.stubEnv('VITE_MOCK_LESSON_CREATION', 'false')
  mockAxiosClient.onGet('/resources-categories/names').reply(200, [])
})

afterEach(() => {
  mockAxiosClient.reset()
  vi.unstubAllEnvs()
})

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

describe('new lesson route', () => {
  it('opens the lesson form from the lessons tab and returns on cancel', async () => {
    const user = userEvent.setup()
    renderRoutes('/my-resources')

    await user.click(
      await screen.findByRole(
        'link',
        { name: 'button.newLesson' },
        { timeout: 10000 }
      )
    )

    expect(
      await screen.findByLabelText(
        'lesson.labels.title',
        {},
        { timeout: 10000 }
      )
    ).toBeVisible()
    expect(screen.getByLabelText('lesson.labels.description')).toBeVisible()
    expect(screen.getByLabelText('lesson.labels.category')).toBeVisible()

    const cancel = screen.getByRole('link', { name: 'common.cancel' })
    const save = screen.getByRole('button', { name: 'common.save' })
    expect([...cancel.parentElement.children]).toEqual([cancel, save])

    await user.click(cancel)
    expect(
      await screen.findByRole('link', { name: 'button.newLesson' })
    ).toBeVisible()
  })

  it('opens the form directly at /new-lesson', async () => {
    renderRoutes('/new-lesson')

    expect(
      await screen.findByLabelText(
        'lesson.labels.title',
        {},
        { timeout: 10000 }
      )
    ).toBeVisible()
  })

  it('discards entered data when cancelled', async () => {
    const user = userEvent.setup()
    renderRoutes('/new-lesson')

    await user.type(
      await screen.findByLabelText('lesson.labels.title'),
      'Draft title'
    )
    await user.type(
      screen.getByLabelText('lesson.labels.description'),
      'Draft description'
    )
    await user.click(screen.getByRole('link', { name: 'common.cancel' }))
    await user.click(
      await screen.findByRole('link', { name: 'button.newLesson' })
    )

    expect(await screen.findByLabelText('lesson.labels.title')).toHaveValue('')
    expect(screen.getByLabelText('lesson.labels.description')).toHaveValue('')
    expect(screen.getByRole('button', { name: 'common.save' })).toBeDisabled()
    expect(mockAxiosClient.history.post).toHaveLength(0)
  })
})

describe('mock lesson submission', () => {
  it('enables save only when both fields contain text', async () => {
    vi.stubEnv('VITE_MOCK_LESSON_CREATION', 'true')
    const user = userEvent.setup()
    renderRoutes('/new-lesson')

    const title = await screen.findByLabelText('lesson.labels.title')
    const description = screen.getByLabelText('lesson.labels.description')
    const save = screen.getByRole('button', { name: 'common.save' })
    expect(title).toBeRequired()
    expect(save).toBeDisabled()
    await user.type(title, 'Title')
    expect(save).toBeDisabled()
    await user.type(description, '   ')
    expect(save).toBeDisabled()
    await user.type(description, 'Text')
    expect(save).toBeEnabled()
    await user.clear(title)
    expect(save).toBeDisabled()
    await user.type(title, '   ')
    expect(save).toBeDisabled()
    expect(mockAxiosClient.history.post).toHaveLength(0)
  })

  it('simulates submission without saving or calling the backend', async () => {
    vi.stubEnv('VITE_MOCK_LESSON_CREATION', 'true')
    const user = userEvent.setup()
    renderRoutes('/new-lesson')

    await user.type(
      await screen.findByLabelText('lesson.labels.title'),
      'Title'
    )
    await user.type(screen.getByLabelText('lesson.labels.description'), 'Text')
    await user.click(screen.getByRole('button', { name: 'common.save' }))

    expect(await screen.findByText('lesson.mockNotSaved')).toBeVisible()
    expect(
      await screen.findByRole('link', { name: 'button.newLesson' })
    ).toBeVisible()
    expect(mockAxiosClient.history.post).toHaveLength(0)
  })

  it('uses the real API path when mock mode is disabled', async () => {
    mockAxiosClient.onPost('/lessons').reply(201, {})
    const user = userEvent.setup()
    renderRoutes('/new-lesson')

    await user.type(
      await screen.findByLabelText('lesson.labels.title'),
      'Title'
    )
    await user.type(screen.getByLabelText('lesson.labels.description'), 'Text')
    await user.click(screen.getByRole('button', { name: 'common.save' }))

    expect(await screen.findByText('lesson.successAddedLesson')).toBeVisible()
    expect(mockAxiosClient.history.post).toHaveLength(1)
    expect(JSON.parse(mockAxiosClient.history.post[0].data)).toMatchObject({
      title: 'Title',
      description: 'Text'
    })
  })

  it('shows a server error and keeps the entered data', async () => {
    mockAxiosClient.onPost('/lessons').reply(500, {
      status: 500,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Unexpected server error'
    })
    const user = userEvent.setup()
    renderRoutes('/new-lesson')

    await user.type(
      await screen.findByLabelText('lesson.labels.title'),
      'Draft title'
    )
    await user.type(
      screen.getByLabelText('lesson.labels.description'),
      'Draft description'
    )
    await user.click(screen.getByRole('button', { name: 'common.save' }))

    expect(
      await screen.findByText('errors.INTERNAL_SERVER_ERROR')
    ).toBeVisible()
    expect(screen.getByLabelText('lesson.labels.title')).toHaveValue(
      'Draft title'
    )
    expect(screen.getByLabelText('lesson.labels.description')).toHaveValue(
      'Draft description'
    )
    expect(
      screen.queryByText('lesson.successAddedLesson')
    ).not.toBeInTheDocument()
    expect(mockAxiosClient.history.post).toHaveLength(1)
  })
})
