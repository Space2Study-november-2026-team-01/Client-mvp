import { fireEvent, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import SubjectsStep from '~/containers/tutor-home-page/subjects-step/SubjectsStep'
import { StepProvider, useStepContext } from '~/context/step-context'
import { mockSubjectCategories } from '~/mocks/subjectSelection'
import { renderWithProviders } from '~tests/test-utils'

const categoryIds = {
  science: mockSubjectCategories.find((category) => category.name === 'Science')
    ._id,
  mathematics: mockSubjectCategories.find(
    (category) => category.name === 'Mathematics'
  )._id
}

const subjectIds = {
  botany: 'mock-subject-botany',
  biochemistry: 'mock-subject-biochemistry',
  genetics: 'mock-subject-genetics'
}

const addSubjectButtonText = 'becomeTutor.categories.btnText'

const StepDataProbe = ({ stepLabel }) => {
  const { stepData, subjectCategory } = useStepContext()

  return (
    <>
      <output data-testid='selected-category'>{subjectCategory ?? ''}</output>
      <output data-testid='selected-subjects'>
        {JSON.stringify(stepData[stepLabel])}
      </output>
    </>
  )
}

const StepNavigationHarness = ({ stepLabel }) => {
  const [isOnSubjectsStep, setIsOnSubjectsStep] = useState(true)

  return (
    <>
      {isOnSubjectsStep ? (
        <button onClick={() => setIsOnSubjectsStep(false)}>
          Leave SubjectsStep
        </button>
      ) : (
        <button onClick={() => setIsOnSubjectsStep(true)}>
          Return to SubjectsStep
        </button>
      )}
      {isOnSubjectsStep && <SubjectsStep stepLabel={stepLabel} />}
    </>
  )
}

const renderSubjectsStep = ({
  stepLabel = 'subjects',
  children = <SubjectsStep stepLabel={stepLabel} />
} = {}) =>
  renderWithProviders(
    <StepProvider
      initialValues={{}}
      stepLabels={['generalInfo', stepLabel, 'language', 'photo']}
    >
      <>
        {children}
        <StepDataProbe stepLabel={stepLabel} />
      </>
    </StepProvider>
  )

const selectOption = async (input, name) => {
  await userEvent.click(input)
  fireEvent.click(await screen.findByRole('option', { name }))
}

const getAutocompleteClearButton = (input) => {
  const autocomplete = input.closest('.MuiAutocomplete-root')

  return within(autocomplete).getByTitle('Clear')
}

const chooseCategory = async (name = 'Science') => {
  const categoryInput = screen.getAllByRole('combobox')[0]
  await selectOption(categoryInput, name)
  return screen.getAllByRole('combobox')[1]
}

const changeCategory = async (name) => {
  const categoryInput = screen.getAllByRole('combobox')[0]
  await userEvent.click(categoryInput)
  fireEvent.change(categoryInput, { target: { value: name } })
  fireEvent.click(await screen.findByRole('option', { name }))
  return screen.getAllByRole('combobox')[1]
}

const addSubject = async (input, name) => {
  await selectOption(input, name)
  await userEvent.click(
    screen.getByRole('button', { name: addSubjectButtonText })
  )
}

describe('SubjectsStep', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('adds subjects only after clicking Add one more subject', async () => {
    renderSubjectsStep()
    const subjectInput = await chooseCategory()
    const addButton = screen.getByRole('button', {
      name: addSubjectButtonText
    })

    expect(addButton).toBeDisabled()

    await selectOption(subjectInput, 'Botany')
    expect(screen.getByTestId('selected-subjects')).toHaveTextContent('[]')

    await userEvent.click(addButton)

    expect(screen.getByTestId('selected-subjects')).toHaveTextContent(
      `["${subjectIds.botany}"]`
    )
    expect(screen.getByText('Botany')).toBeInTheDocument()
    expect(subjectInput).toHaveValue('')
  })

  it('keeps multiple selected subjects in the student Interests step', async () => {
    renderSubjectsStep({ stepLabel: 'interests' })
    const subjectInput = await chooseCategory()

    await addSubject(subjectInput, 'Botany')
    await addSubject(subjectInput, 'Biochemistry')

    expect(screen.getByTestId('selected-subjects')).toHaveTextContent(
      `["${subjectIds.botany}","${subjectIds.biochemistry}"]`
    )
    expect(screen.getByText('Botany')).toBeInTheDocument()
    expect(screen.getByText('Biochemistry')).toBeInTheDocument()
  })

  it('loads the available subjects for the selected category', async () => {
    renderSubjectsStep()
    const subjectInput = await chooseCategory('Mathematics')

    await userEvent.click(subjectInput)

    expect(await screen.findByRole('option', { name: 'Algebra' })).toBeVisible()
    expect(screen.getByRole('option', { name: 'Geometry' })).toBeVisible()
    expect(screen.getByRole('option', { name: 'Calculus' })).toBeVisible()
    expect(screen.getByRole('option', { name: 'Statistics' })).toBeVisible()
  })

  it('preserves student interest chips when selecting from another category', async () => {
    renderSubjectsStep({ stepLabel: 'interests' })
    let subjectInput = await chooseCategory()
    await addSubject(subjectInput, 'Botany')

    subjectInput = await changeCategory('Mathematics')

    expect(screen.getByTestId('selected-subjects')).toHaveTextContent(
      `["${subjectIds.botany}"]`
    )
    expect(screen.getByText('Botany')).toBeInTheDocument()

    await addSubject(subjectInput, 'Mathematics')

    expect(screen.getByTestId('selected-subjects')).toHaveTextContent(
      `["${subjectIds.botany}","mock-subject-mathematics"]`
    )
    expect(screen.getByText('Botany')).toBeInTheDocument()
    expect(screen.getByText('Mathematics')).toBeInTheDocument()
  })

  it('shows two chips and opens all selected chips from the counter', async () => {
    renderSubjectsStep()
    const subjectInput = await chooseCategory()

    await addSubject(subjectInput, 'Botany')
    await addSubject(subjectInput, 'Biochemistry')
    await addSubject(subjectInput, 'Genetics')

    expect(screen.getByTestId('selected-subjects')).toHaveTextContent(
      `["${subjectIds.botany}","${subjectIds.biochemistry}","${subjectIds.genetics}"]`
    )
    expect(screen.getByText('Botany')).toBeInTheDocument()
    expect(screen.getByText('Biochemistry')).toBeInTheDocument()
    expect(screen.getByTestId('amount-of-chips')).toHaveTextContent('+1')

    await userEvent.click(screen.getByTestId('amount-of-chips'))

    const chipsPopover = await screen.findByTestId('app-popover')
    expect(within(chipsPopover).getByText('Genetics')).toBeInTheDocument()

    const deleteButtons = within(chipsPopover).getAllByTestId('close-btn')
    await userEvent.click(deleteButtons[2])

    expect(screen.getByTestId('selected-subjects')).toHaveTextContent(
      `["${subjectIds.botany}","${subjectIds.biochemistry}"]`
    )
    expect(screen.queryByTestId('amount-of-chips')).not.toBeInTheDocument()
  })

  it('preserves selected subjects when the category changes or is cleared', async () => {
    renderSubjectsStep()
    let subjectInput = await chooseCategory()
    await addSubject(subjectInput, 'Botany')

    const categoryInput = screen.getAllByRole('combobox')[0]
    subjectInput = await changeCategory('Mathematics')

    expect(screen.getByTestId('selected-category')).toHaveTextContent(
      categoryIds.mathematics
    )
    expect(screen.getByTestId('selected-subjects')).toHaveTextContent(
      `["${subjectIds.botany}"]`
    )
    expect(screen.getByText('Botany')).toBeInTheDocument()

    await selectOption(subjectInput, 'Mathematics')
    await userEvent.click(
      screen.getByRole('button', { name: addSubjectButtonText })
    )
    fireEvent.click(getAutocompleteClearButton(categoryInput))

    expect(screen.getByTestId('selected-category')).toHaveTextContent('')
    expect(screen.getByTestId('selected-subjects')).toHaveTextContent(
      `["${subjectIds.botany}","mock-subject-mathematics"]`
    )
    expect(screen.getByText('Botany')).toBeInTheDocument()
    expect(screen.getByText('Mathematics')).toBeInTheDocument()
    expect(screen.getAllByRole('combobox')[1]).toBeDisabled()
  })

  it('preserves selected subjects across step unmount and remount', async () => {
    renderSubjectsStep({
      stepLabel: 'interests',
      children: <StepNavigationHarness stepLabel='interests' />
    })
    let subjectInput = await chooseCategory()
    await addSubject(subjectInput, 'Botany')
    subjectInput = await changeCategory('Mathematics')
    await addSubject(subjectInput, 'Mathematics')

    await userEvent.click(
      screen.getByRole('button', { name: 'Leave SubjectsStep' })
    )
    await userEvent.click(
      screen.getByRole('button', { name: 'Return to SubjectsStep' })
    )

    expect(await screen.findByText('Botany')).toBeInTheDocument()
    expect(screen.getByText('Mathematics')).toBeInTheDocument()
    expect(screen.getByTestId('selected-subjects')).toHaveTextContent(
      `["${subjectIds.botany}","mock-subject-mathematics"]`
    )
  })
})
