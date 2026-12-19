import { SyntheticEvent, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { AxiosResponse } from 'axios'

import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

import useAxios from '~/hooks/use-axios'
import useForm from '~/hooks/use-form'
import useConfirm from '~/hooks/use-confirm'
import { useModalContext } from '~/context/modal-context'
import { useSnackBarContext } from '~/context/snackbar-context'
import Image from '~/assets/img/signup-dialog/student.svg'
import AppAutoComplete from '~/components/app-auto-complete/AppAutoComplete'
import AppTextArea from '~/components/app-text-area/AppTextArea'
import TitleWithDescription from '~/components/title-with-description/TitleWithDescription'
import AppButton from '~/components/app-button/AppButton'
import AppTextField from '~/components/app-text-field/AppTextField'

import { ButtonTypeEnum, ComponentEnum, ErrorResponse } from '~/types'
import { snackbarVariants } from '~/constants'
import {
  mockExistingSubjects,
  mockCategoryOptions,
  validations
} from '~/containers/find-offer/create-new-subject/CreateNewSubject.constants'
import { styles } from '~/containers/find-offer/create-new-subject/CreateNewSubject.styles'

const CreateSubjectModal = () => {
  const { closeModal } = useModalContext()
  const { setNeedConfirmation } = useConfirm()
  const { setAlert } = useSnackBarContext()
  const { t } = useTranslation()

  const handleResponseError = (error: ErrorResponse) => {
    setAlert({
      severity: snackbarVariants.error,
      message: error ? `errors.${error.code}` : ''
    })
  }

  const handleResponse = () => {
    setAlert({
      severity: snackbarVariants.success,
      message: 'categoriesPage.newSubject.successMessage'
    })
    closeModal()
  }

  const sendSubjectRequest = (): Promise<AxiosResponse> => null

  const { loading, fetchData } = useAxios({
    service: sendSubjectRequest,
    fetchOnMount: false,
    defaultResponse: null,
    onResponse: handleResponse,
    onResponseError: handleResponseError
  })

  const {
    data,
    errors,
    isDirty,
    handleInputChange,
    handleBlur,
    handleNonInputValueChange,
    handleSubmit
  } = useForm({
    initialValues: {
      subject: '',
      category: '',
      info: ''
    },
    onSubmit: fetchData,
    validations
  })

  useEffect(() => {
    setNeedConfirmation(isDirty)
  }, [isDirty, setNeedConfirmation])

  const categoryOptions = mockCategoryOptions.map(({ value, title }) => ({
    value,
    label: t(title)
  }))
  const selectedCategory =
    categoryOptions.find(({ value }) => value === data.category) ??
    (data.category ? data.category : null)
  const isExistingSubject = mockExistingSubjects.some(
    (subject) => subject.toLowerCase() === data.subject.trim().toLowerCase()
  )

  return (
    <Box sx={styles.root}>
      <Box sx={styles.imgWrapper}>
        <Box component='img' src={Image} sx={styles.img} />
      </Box>
      <Box
        component={ComponentEnum.Form}
        onSubmit={handleSubmit}
        sx={styles.formWrapper}
      >
        <TitleWithDescription
          description={t('categoriesPage.newSubject.description')}
          style={styles.titleDescription}
          title={t('categoriesPage.newSubject.title')}
        />
        <Box sx={styles.fieldGroup.subject}>
          <Typography sx={styles.inputTitle}>
            {t('categoriesPage.newSubject.subject')}
          </Typography>
          <AppTextField
            errorMsg={t(errors.subject)}
            fullWidth
            label={t('categoriesPage.newSubject.labels.subject')}
            onBlur={handleBlur('subject')}
            onChange={handleInputChange('subject')}
            value={data.subject}
            withHelperText={Boolean(errors.subject)}
          />
          {isExistingSubject && (
            <Typography role='status' sx={styles.subjectWarning}>
              {t('categoriesPage.newSubject.subjectAlreadyExists')}
            </Typography>
          )}
        </Box>
        <Box sx={styles.fieldGroup.category}>
          <Typography sx={styles.inputTitle}>
            {t('categoriesPage.newSubject.category')}
          </Typography>
          <AppAutoComplete
            forcePopupIcon
            freeSolo
            fullWidth
            getOptionLabel={(
              option: (typeof categoryOptions)[number] | string
            ) => (typeof option === 'string' ? option : option.label)}
            isOptionEqualToValue={(
              option: (typeof categoryOptions)[number],
              value: (typeof categoryOptions)[number] | string
            ) => typeof value !== 'string' && option.value === value.value}
            onBlur={handleBlur('category')}
            onChange={(
              _: SyntheticEvent,
              value: (typeof categoryOptions)[number] | string | null
            ) =>
              handleNonInputValueChange(
                'category',
                typeof value === 'string' ? value : (value?.value ?? '')
              )
            }
            onInputChange={(
              _: SyntheticEvent,
              value: string,
              reason: string
            ) => {
              if (reason === 'input' || reason === 'clear') {
                handleNonInputValueChange('category', value)
              }
            }}
            openOnFocus
            options={categoryOptions}
            textFieldProps={{
              label: t('offerPage.labels.category'),
              error: Boolean(errors.category),
              helperText: errors.category ? t(errors.category) : undefined
            }}
            value={selectedCategory}
          />
        </Box>
        <AppTextArea
          errorMsg={t(errors.info)}
          fullWidth
          label={t('offerDetailsPage.enrollOffer.labels.info')}
          maxLength={1000}
          onBlur={handleBlur('info')}
          onChange={handleInputChange('info')}
          sx={styles.textArea}
          title={t('categoriesPage.newSubject.info')}
          value={data.info}
        />
        <AppButton
          loading={loading}
          sx={styles.button}
          type={ButtonTypeEnum.Submit}
        >
          {t('button.sendRequest')}
        </AppButton>
      </Box>
    </Box>
  )
}

export default CreateSubjectModal
