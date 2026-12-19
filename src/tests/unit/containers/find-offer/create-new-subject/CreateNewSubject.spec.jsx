import { fireEvent, render, screen, waitFor } from '@testing-library/react'

import { ConfirmationDialogProvider } from '~/context/confirm-context'
import CreateSubjectModal from '~/containers/find-offer/create-new-subject/CreateNewSubject'
import { validations } from '~/containers/find-offer/create-new-subject/CreateNewSubject.constants'
import { beforeEach } from 'vitest'

describe('CreateSubjectModal container', () => {
  beforeEach(async () => {
    await waitFor(() => {
      render(
        <ConfirmationDialogProvider>
          <CreateSubjectModal />
        </ConfirmationDialogProvider>
      )
    })
  })

  it('should render component', () => {
    const title = screen.getByText('categoriesPage.newSubject.title')

    expect(title).toBeInTheDocument()
  })
  it('should filter and select a category from autocomplete options', async () => {
    fireEvent.mouseDown(screen.getByRole('combobox'))
    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'Math' }
    })

    const categoryOption = await screen.findByRole('option', {
      name: 'categoriesPage.newSubject.categoryOptions.mathematics'
    })
    fireEvent.click(categoryOption)

    expect(screen.getByRole('combobox')).toHaveValue(
      'categoriesPage.newSubject.categoryOptions.mathematics'
    )
  })

  it('should show a dropdown icon that opens category options', async () => {
    fireEvent.click(screen.getByTitle('Open'))

    expect(
      await screen.findByRole('option', {
        name: 'categoriesPage.newSubject.categoryOptions.mathematics'
      })
    ).toBeInTheDocument()
  })

  it('should allow entering a category not present in the mock options', () => {
    const categoryInput = screen.getByRole('combobox')
    fireEvent.change(categoryInput, {
      target: { value: 'Astronomy' }
    })
    fireEvent.keyDown(categoryInput, { key: 'Enter' })

    expect(categoryInput).toHaveValue('Astronomy')
  })

  it('should warn when the entered subject already exists', () => {
    const subjectInput = screen.getByLabelText(
      'categoriesPage.newSubject.labels.subject'
    )
    fireEvent.change(subjectInput, { target: { value: ' algebra ' } })

    expect(
      screen.getByText('categoriesPage.newSubject.subjectAlreadyExists')
    ).toBeInTheDocument()
  })

  it('should require at least 10 characters in additional information', () => {
    expect(validations.info('123456789')).toBe('common.errorMessages.shortText')
    expect(validations.info('1234567890')).toBeUndefined()
  })
})
