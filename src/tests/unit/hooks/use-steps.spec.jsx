import { act, waitFor } from '@testing-library/react'
import { useEffect } from 'react'
import { afterEach, describe, expect, it } from 'vitest'

import { StepProvider, useStepContext } from '~/context/step-context'
import useSteps from '~/hooks/use-steps'
import { studentStepLabels } from '~/components/user-steps-wrapper/constants'
import { mockAxiosClient, renderWithProviders } from '~tests/test-utils'

const studentInterests = ['subject-one', 'subject-two']

const SetStudentInterests = () => {
  const { handleStepData } = useStepContext()

  useEffect(() => {
    handleStepData('interests', studentInterests)
  }, [handleStepData])

  return null
}

const SubmitController = ({ onSubmitReady }) => {
  const { stepOperation } = useSteps({ steps: studentStepLabels })

  useEffect(() => {
    onSubmitReady(stepOperation.handleSubmit)
  }, [onSubmitReady, stepOperation.handleSubmit])

  return null
}

describe('useSteps', () => {
  afterEach(() => {
    mockAxiosClient.reset()
  })

  it('submits interests-step subjects as mainSubjects for a student', async () => {
    let submit
    let requestData
    mockAxiosClient.onPatch().reply((config) => {
      requestData = JSON.parse(config.data)
      return [200, {}]
    })

    renderWithProviders(
      <StepProvider
        initialValues={{
          firstName: 'Student',
          lastName: 'Tester',
          country: 'UA',
          city: 'Kyiv',
          professionalSummary: ''
        }}
        stepLabels={studentStepLabels}
      >
        <SetStudentInterests />
        <SubmitController onSubmitReady={(handler) => (submit = handler)} />
      </StepProvider>
    )

    await waitFor(() => expect(submit).toBeTypeOf('function'))
    await act(async () => {
      submit()
    })
    await waitFor(() => expect(requestData).toBeDefined())

    expect(requestData.mainSubjects).toEqual(studentInterests)
  })
})
