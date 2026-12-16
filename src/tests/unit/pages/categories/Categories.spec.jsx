import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import Categories from '~/pages/categories/Categories'
import { URLs } from '~/constants/request'
import { mockAxiosClient, renderWithProviders } from '~tests/test-utils'

describe('Categories offer and request banner', () => {
  const category = { _id: 'category-1', name: 'Languages' }
  const subject = { _id: 'subject-1', name: 'English' }

  beforeEach(() => {
    mockAxiosClient.onGet(URLs.categories.getNames).reply(200, [category])
    mockAxiosClient
      .onGet(`${URLs.categories.get}/${category._id}${URLs.subjects.getNames}`)
      .reply(200, [subject])
  })

  afterEach(() => mockAxiosClient.reset())

  const renderCategories = (userRole) =>
    renderWithProviders(<Categories />, {
      preloadedState: { appMain: { userRole } }
    })

  it.each(['student', 'tutor'])(
    'opens the creation dialog for a %s',
    async (role) => {
      const user = userEvent.setup()
      renderCategories(role)

      expect(
        screen.getByText(`findOffers.offerRequestBlock.title.${role}`)
      ).toBeVisible()
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      await user.click(
        screen.getByRole('button', {
          name: `offerPage.createOffer.buttonTitles.${role}`
        })
      )
      const dialog = await screen.findByRole('dialog', {
        name: `offerPage.createOffer.title.${role}`
      })
      expect(dialog).toBeVisible()
      await user.click(
        within(dialog).getByRole('button', { name: 'common.cancel' })
      )
      await waitFor(() => expect(dialog).not.toBeInTheDocument())
    }
  )

  it('submits a request with the selected category and subject', async () => {
    mockAxiosClient.onPost(URLs.offers.post).reply(201, { _id: 'request-1' })
    const user = userEvent.setup()
    renderCategories('student')
    await user.click(
      screen.getByRole('button', {
        name: 'offerPage.createOffer.buttonTitles.student'
      })
    )
    const dialog = within(await screen.findByRole('dialog'))

    await user.type(
      dialog.getByRole('textbox', { name: 'offerPage.labels.title' }),
      'Learn English'
    )
    await user.click(
      dialog.getByRole('combobox', { name: 'offerPage.labels.category' })
    )
    await user.click(await screen.findByRole('option', { name: 'Languages' }))
    await user.click(
      dialog.getByRole('combobox', { name: 'offerPage.labels.subject' })
    )
    await user.click(await screen.findByRole('option', { name: 'English' }))
    await user.click(
      dialog.getByRole('combobox', { name: 'common.labels.level' })
    )
    await user.click(screen.getByRole('option', { name: 'Beginner' }))
    await user.click(
      dialog.getByRole('combobox', { name: 'offerPage.labels.language' })
    )
    await user.click(screen.getByRole('option', { name: 'Ukrainian' }))
    await user.type(
      dialog.getByRole('spinbutton', { name: 'common.uahSlashHour' }),
      '300'
    )
    await user.type(
      dialog.getByRole('textbox', {
        name: 'offerPage.labels.describe.student'
      }),
      'Practice conversation'
    )
    await user.click(
      dialog.getByRole('button', {
        name: 'offerPage.createOffer.buttonTitles.student'
      })
    )

    expect(
      await screen.findByText('offerPage.createOffer.successMessage')
    ).toBeVisible()
    expect(JSON.parse(mockAxiosClient.history.post[0].data)).toEqual({
      title: 'Learn English',
      description: 'Practice conversation',
      category: category._id,
      subject: subject._id,
      price: 300,
      proficiencyLevel: 'Beginner',
      languages: ['Ukrainian']
    })
  })
})
