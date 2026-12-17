import { createContext, useCallback, useContext, useState } from 'react'

const StepContext = createContext()

const StepProvider = ({ children, initialValues, stepLabels }) => {
  const [generalData, setGeneralData] = useState({
    data: initialValues,
    errors: {}
  })
  const [subject, setSubject] = useState([])
  const [subjectCategory, setSubjectCategory] = useState(null)
  const [subjectOptions, setSubjectOptions] = useState([])
  const [language, setLanguage] = useState(null)
  const [photo, setPhoto] = useState([])
  const [validationAttempt, setValidationAttempt] = useState(0)
  const [generalInfoActive, setGeneralInfoActive] = useState(false)
  const [generalLabel, subjectLabel, languageLabel, photoLabel] = stepLabels

  const stepData = {
    [generalLabel]: generalData,
    [subjectLabel]: subject,
    [languageLabel]: language,
    [photoLabel]: photo
  }

  const handleStepData = useCallback(
    (stepLabel, data, errors) => {
      switch (stepLabel) {
        case generalLabel:
          setGeneralData({ data, errors })
          break
        case subjectLabel:
          setSubject(data)
          break
        case languageLabel:
          setLanguage(data)
          break
        case photoLabel:
          setPhoto(data)
          break
        default:
          return
      }
    },
    [generalLabel, subjectLabel, languageLabel, photoLabel]
  )

  const requestValidation = useCallback(() => {
    setValidationAttempt((attempt) => attempt + 1)
  }, [])

  return (
    <StepContext.Provider
      value={{
        stepData,
        handleStepData,
        subjectCategory,
        setSubjectCategory,
        subjectOptions,
        setSubjectOptions,
        validationAttempt,
        requestValidation,
        generalInfoActive,
        setGeneralInfoActive
      }}
    >
      {children}
    </StepContext.Provider>
  )
}

/**
 * @returns {{
 *   stepData: Record<string, unknown>,
 *   handleStepData: (stepLabel: string, data: unknown, errors?: unknown) => void
 * } | undefined}
 */
const useStepContext = () => useContext(StepContext)

export { StepProvider, useStepContext }
