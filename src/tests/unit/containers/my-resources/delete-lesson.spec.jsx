import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError, AxiosHeaders } from 'axios'
import { vi } from 'vitest'

import MockLessons from '~/containers/my-resources/mock-lessons/MockLessons'
import MyResourcesTable from '~/containers/my-resources/my-resources-table/MyResourcesTable'
import MyResources from '~/pages/my-resources/MyResources'
import { ResourcesTabsEnum, SortEnum } from '~/types'
import { renderWithProviders } from '~tests/test-utils'

const openDeleteDialog = async (user, title) => {
  const row = screen.getByText(title).closest('tr')
  await user.click(within(row).getByTestId('menu-icon'))
  await user.click(screen.getByRole('menuitem', { name: 'common.delete' }))
}

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('mock lesson deletion', () => {
  it('only shows test lessons when the development flag is enabled', () => {
    vi.stubEnv('VITE_MOCK_LESSON_DELETION', 'false')
    const { unmount } = renderWithProviders(<MyResources />)
    expect(
      screen.queryByText('Introduction to algebra')
    ).not.toBeInTheDocument()
    unmount()

    vi.stubEnv('VITE_MOCK_LESSON_DELETION', 'true')
    renderWithProviders(<MyResources />)
    expect(screen.getByText('Introduction to algebra')).toBeVisible()
  })

  it('keeps the lesson when deletion is cancelled', async () => {
    const user = userEvent.setup()
    renderWithProviders(<MockLessons />)
    await openDeleteDialog(user, 'Introduction to algebra')

    expect(
      screen.getByText('myResourcesPage.lessons.confirmDeletionTitle')
    ).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'common.no' }))

    expect(screen.getByText('Introduction to algebra')).toBeVisible()
    expect(
      screen.queryByText('myResourcesPage.lessons.successDeletion')
    ).not.toBeInTheDocument()
  })

  it('shows a disabled edit placeholder', async () => {
    const user = userEvent.setup()
    renderWithProviders(<MockLessons />)
    const row = screen.getByText('Introduction to algebra').closest('tr')
    await user.click(within(row).getByTestId('menu-icon'))
    expect(
      screen.getByRole('menuitem', { name: 'common.edit' })
    ).toHaveAttribute('aria-disabled', 'true')
    await user.click(screen.getByRole('menuitem', { name: 'common.edit' }))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getByText('Introduction to algebra')).toBeVisible()
  })

  it('removes only the confirmed lesson and resets on remount', async () => {
    const user = userEvent.setup()
    const { unmount } = renderWithProviders(<MockLessons />)
    await openDeleteDialog(user, 'Introduction to algebra')
    await user.click(screen.getByRole('button', { name: 'common.yes' }))

    await waitFor(() =>
      expect(
        screen.queryByText('Introduction to algebra')
      ).not.toBeInTheDocument()
    )
    expect(screen.getByText('Introduction to geometry')).toBeVisible()
    expect(
      await screen.findByText('myResourcesPage.lessons.successDeletion')
    ).toBeVisible()

    unmount()
    renderWithProviders(<MockLessons />)
    expect(screen.getByText('Introduction to algebra')).toBeVisible()
  })
})

describe('resource table deletion failures', () => {
  it('refreshes after a successful retry following an error', async () => {
    const user = userEvent.setup()
    const deleteService = vi
      .fn()
      .mockRejectedValueOnce(new AxiosError('Network error'))
      .mockResolvedValueOnce({})
    const getData = vi.fn().mockResolvedValue(undefined)
    renderWithProviders(
      <MyResourcesTable
        actions={{}}
        columns={[
          { label: 'Title', calculatedCellValue: (item) => item.title }
        ]}
        data={{
          response: { items: [{ _id: '1', title: 'Test lesson' }], count: 1 },
          getData
        }}
        itemsPerPage={10}
        pagination={{ page: 1 }}
        resource={ResourcesTabsEnum.Lessons}
        services={{ deleteService }}
        sort={{
          sort: { order: SortEnum.Asc, orderBy: 'title' },
          onRequestSort: vi.fn()
        }}
      />
    )

    await openDeleteDialog(user, 'Test lesson')
    await user.click(screen.getByRole('button', { name: 'common.yes' }))
    expect(await screen.findByText('errors.UNKNOWN_ERROR')).toBeVisible()
    expect(getData).not.toHaveBeenCalled()

    await openDeleteDialog(user, 'Test lesson')
    await user.click(screen.getByRole('button', { name: 'common.yes' }))
    await waitFor(() => expect(getData).toHaveBeenCalledTimes(1))
    expect(
      await screen.findByText('myResourcesPage.lessons.successDeletion')
    ).toBeVisible()
  })

  it.each([
    ['network', new AxiosError('Network error'), 'errors.UNKNOWN_ERROR'],
    [
      'server',
      new AxiosError('Server error', 'ERR_BAD_RESPONSE', undefined, undefined, {
        data: { code: 'FORBIDDEN' },
        status: 403,
        statusText: 'Forbidden',
        headers: new AxiosHeaders(),
        config: { headers: new AxiosHeaders() }
      }),
      'errors.FORBIDDEN'
    ]
  ])(
    'reports a %s error without refreshing or showing success',
    async (_, error, message) => {
      const user = userEvent.setup()
      const deleteService = vi.fn().mockRejectedValue(error)
      const getData = vi.fn()
      renderWithProviders(
        <MyResourcesTable
          actions={{}}
          columns={[
            { label: 'Title', calculatedCellValue: (item) => item.title }
          ]}
          data={{
            response: { items: [{ _id: '1', title: 'Test lesson' }], count: 1 },
            getData
          }}
          itemsPerPage={10}
          pagination={{ page: 1 }}
          resource={ResourcesTabsEnum.Lessons}
          services={{ deleteService }}
          sort={{
            sort: { order: SortEnum.Asc, orderBy: 'title' },
            onRequestSort: vi.fn()
          }}
        />
      )

      await openDeleteDialog(user, 'Test lesson')
      await user.click(screen.getByRole('button', { name: 'common.yes' }))

      expect(await screen.findByText(message)).toBeVisible()
      expect(deleteService).toHaveBeenCalledWith('1')
      expect(getData).not.toHaveBeenCalled()
      expect(screen.getByText('Test lesson')).toBeVisible()
      expect(
        screen.queryByText('myResourcesPage.lessons.successDeletion')
      ).not.toBeInTheDocument()
    }
  )
})
