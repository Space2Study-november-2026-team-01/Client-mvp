import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import { useLocation } from 'react-router-dom'

import LessonContainer from '~/containers/my-resources/lesson-container/LessonContainer'
import { URLs } from '~/constants/request'
import { authRoutes } from '~/router/constants/authRoutes'
import { mockAxiosClient, renderWithProviders } from '~tests/test-utils'

const lesson = {
  _id: 'lesson-1',
  title: 'First lesson',
  category: { _id: 'category-1', name: 'Grammar' },
  updatedAt: '2026-01-01T00:00:00.000Z'
}

const lessonUrl = `${URLs.resources.lessons.delete}/${lesson._id}`

const Location = () => <output>{useLocation().pathname}</output>

const renderLessons = () =>
  renderWithProviders(
    <>
      <LessonContainer />
      <Location />
    </>
  )

describe('LessonContainer', () => {
  afterEach(() => mockAxiosClient.reset())

  it('handles the mocked empty list and links to the lesson form', async () => {
    mockAxiosClient
      .onGet(URLs.resources.lessons.get)
      .reply(200, { count: 1, items: [] })
    renderLessons()

    expect(
      await screen.findByText('myResourcesPage.lessons.emptyItems')
    ).toBeVisible()
    fireEvent.click(screen.getByRole('link', { name: 'button.newLesson' }))
    expect(
      screen.getByText(authRoutes.myResources.newLesson.path)
    ).toBeVisible()
  })

  it('searches lessons and opens the matching lesson for editing', async () => {
    mockAxiosClient
      .onGet(URLs.resources.lessons.get)
      .reply(({ params }) => [
        200,
        params.title === 'First'
          ? { count: 1, items: [lesson] }
          : { count: 0, items: [] }
      ])
    renderLessons()

    fireEvent.change(screen.getByPlaceholderText('common.search'), {
      target: { value: 'First' }
    })
    expect(await screen.findByText(lesson.title)).toBeVisible()
    expect(screen.getByText(lesson.category.name)).toBeVisible()
    expect(mockAxiosClient.history.get.at(-1).params).toMatchObject({
      title: 'First',
      skip: 0
    })

    fireEvent.click(screen.getByTestId('menu-icon'))
    fireEvent.click(screen.getByText('common.edit'))
    expect(
      screen.getByText(
        `${authRoutes.myResources.editLesson.path}/${lesson._id}`
      )
    ).toBeVisible()
  })

  it('shows a fallback error when a list request fails without a response body', async () => {
    mockAxiosClient.onGet(URLs.resources.lessons.get).reply(404)
    renderLessons()

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'errors.UNKNOWN_ERROR'
    )
  })

  it('deletes only after confirmation and refreshes the list on success', async () => {
    const list = mockAxiosClient.onGet(URLs.resources.lessons.get)
    list.replyOnce(200, { count: 1, items: [lesson] })
    list.reply(200, { count: 0, items: [] })
    mockAxiosClient.onDelete(lessonUrl).reply(204)
    renderLessons()

    fireEvent.click(await screen.findByTestId('menu-icon'))
    fireEvent.click(screen.getByText('common.delete'))
    const dialog = within(await screen.findByRole('dialog'))
    expect(
      dialog.getByText('myResourcesPage.lessons.confirmDeletionTitle')
    ).toBeVisible()
    expect(mockAxiosClient.history.delete).toHaveLength(0)
    fireEvent.click(dialog.getByRole('button', { name: 'common.yes' }))

    expect(
      await screen.findByText('myResourcesPage.lessons.emptyItems')
    ).toBeVisible()
    expect(mockAxiosClient.history.delete[0].url).toBe(lessonUrl)
    expect(mockAxiosClient.history.get).toHaveLength(2)
  })

  it('shows a deletion error and keeps the lesson available', async () => {
    mockAxiosClient
      .onGet(URLs.resources.lessons.get)
      .reply(200, { count: 1, items: [lesson] })
    mockAxiosClient.onDelete(lessonUrl).reply(403, { code: 'FORBIDDEN' })
    renderLessons()

    fireEvent.click(await screen.findByTestId('menu-icon'))
    fireEvent.click(screen.getByText('common.delete'))
    fireEvent.click(screen.getByRole('button', { name: 'common.yes' }))

    await waitFor(() =>
      expect(screen.getByRole('alert')).toHaveTextContent('errors.FORBIDDEN')
    )
    expect(screen.getByText(lesson.title)).toBeVisible()
    expect(mockAxiosClient.history.get).toHaveLength(1)
  })
})
