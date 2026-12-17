import { useCallback, useState } from 'react'

import useAxios from '~/hooks/use-axios'
import { useAppSelector } from '~/hooks/use-redux'

import { useModalContext } from '~/context/modal-context'
import { useStepContext } from '~/context/step-context'
import { useSnackBarContext } from '~/context/snackbar-context'
import {
  buildGeneralInfoErrors,
  hasGeneralInfoErrors
} from '~/containers/tutor-home-page/general-info-step/general-info-validation'
import { userService } from '~/services/user-service'
import { snackbarVariants } from '~/constants'

const useSteps = ({ steps }) => {
  const [activeStep, setActiveStep] = useState(0)
  const subjectStepLabel = steps.includes('interests')
    ? 'interests'
    : 'subjects'
  const { closeModal } = useModalContext()
  const { stepData, handleStepData, requestValidation, generalInfoActive } =
    useStepContext()
  const { setAlert } = useSnackBarContext()
  const { userId } = useAppSelector((state) => state.appMain)

  const updateUser = useCallback(
    (data) => userService.updateUser(userId, data),
    [userId]
  )

  const handleResponseError = (error) => {
    setAlert({
      severity: snackbarVariants.error,
      message: error ? `errors.${error.code}` : ''
    })
  }

  const handleResponse = () => {
    setAlert({
      severity: snackbarVariants.success,
      message: 'becomeTutor.successMessage'
    })
    closeModal()
  }

  const { loading, fetchData } = useAxios({
    service: updateUser,
    fetchOnMount: false,
    defaultResponse: null,
    onResponse: handleResponse,
    onResponseError: handleResponseError
  })

  const stepErrors = Object.values(stepData).map(
    (data) =>
      data && data.errors && Object.values(data.errors).find((error) => error)
  )

  const revealGeneralInfoErrors = () => {
    const generalStep = steps[0]
    const data = stepData[generalStep]?.data

    if (data) {
      handleStepData(generalStep, data, buildGeneralInfoErrors(data))
    }

    requestValidation?.()
  }

  const next = () => {
    const onGeneralInfo = generalInfoActive && steps[activeStep] === steps[0]

    if (onGeneralInfo && hasGeneralInfoErrors(stepData[steps[0]]?.data)) {
      revealGeneralInfoErrors()
      return
    }

    if (stepErrors[activeStep]) {
      requestValidation?.()
      return
    }

    setActiveStep((prev) => prev + 1)
  }

  const back = () => {
    setActiveStep((prev) => prev - 1)
  }

  const isLastStep = activeStep === steps.length - 1

  const handleSubmit = () => {
    const hasErrors =
      hasGeneralInfoErrors(stepData[steps[0]]?.data) ||
      stepErrors.find((error) => error)

    if (hasErrors) {
      revealGeneralInfoErrors()
      return
    }

    const { firstName, lastName, country, city, professionalSummary } =
      stepData.generalInfo.data

    const data = {
      photo: stepData.photo[0] ? stepData.photo[0] : '',
      firstName,
      lastName,
      address: {
        country: country ?? '',
        city: city ?? ''
      },
      professionalSummary: professionalSummary,
      mainSubjects: stepData[subjectStepLabel] ?? [],
      nativeLanguage: stepData.language ?? ''
    }

    fetchData(data)
  }

  const stepOperation = {
    next,
    back,
    handleSubmit,
    setActiveStep
  }

  return { activeStep, stepErrors, isLastStep, stepOperation, loading }
}

export default useSteps
