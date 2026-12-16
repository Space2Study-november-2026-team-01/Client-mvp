import { FormEvent, useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import MenuItem from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'

import AppButton from '~/components/app-button/AppButton'
import AppTextField from '~/components/app-text-field/AppTextField'
import AsyncAutocomplete from '~/components/async-autocomlete/AsyncAutocomplete'
import { useSnackBarContext } from '~/context/snackbar-context'
import { snackbarVariants } from '~/constants'
import { categoryService } from '~/services/category-service'
import { OfferService } from '~/services/offer-service'
import { subjectService } from '~/services/subject-service'
import {
  ButtonVariantEnum,
  CategoryNameInterface,
  LanguagesEnum,
  ProficiencyLevelEnum,
  SubjectNameInterface,
  UserRoleEnum
} from '~/types'

interface CreateOfferFormProps {
  onClose: () => void
  role: UserRoleEnum.Student | UserRoleEnum.Tutor
}

const CreateOfferForm = ({ onClose, role }: CreateOfferFormProps) => {
  const { t } = useTranslation()
  const { setAlert } = useSnackBarContext()
  const [category, setCategory] = useState<string | null>(null)
  const [subject, setSubject] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(false)
  const [catalogError, setCatalogError] = useState(false)

  const getSubjects = useCallback(
    () => subjectService.getSubjectsNames(category),
    [category]
  )
  const handleCatalogError = () => setCatalogError(true)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!category || !subject || submitting) return

    const data = new FormData(event.currentTarget)
    const title = data.get('title')
    const description = data.get('description')
    if (
      typeof title !== 'string' ||
      !title.trim() ||
      typeof description !== 'string' ||
      !description.trim()
    ) {
      setSubmitError(true)
      return
    }

    setSubmitting(true)
    setSubmitError(false)
    try {
      await OfferService.createOffer({
        title: title.trim(),
        description: description.trim(),
        category,
        subject,
        price: Number(data.get('price')),
        proficiencyLevel: data.get('proficiencyLevel') as ProficiencyLevelEnum,
        languages: [data.get('language') as LanguagesEnum]
      })
      setAlert({
        severity: snackbarVariants.success,
        message: 'offerPage.createOffer.successMessage'
      })
      onClose()
    } catch {
      setSubmitError(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Box
      component='form'
      onSubmit={(event) => void handleSubmit(event)}
      sx={{ display: 'grid', gap: 2, width: { sm: 520 }, maxWidth: '100%' }}
    >
      <Typography component='h2' id='create-offer-title' variant='h5'>
        {t(`offerPage.createOffer.title.${role}`)}
      </Typography>
      <Typography color='text.secondary'>
        {t(`offerPage.createOffer.description.${role}`)}
      </Typography>
      {catalogError && (
        <Alert severity='error'>
          {t('findOffers.offerRequestBlock.catalogError')}
        </Alert>
      )}
      {submitError && (
        <Alert severity='error'>{t('errors.UNKNOWN_ERROR')}</Alert>
      )}
      <AppTextField
        label={t('offerPage.labels.title')}
        name='title'
        required
        withHelperText={false}
      />
      <AsyncAutocomplete<CategoryNameInterface>
        axiosProps={{ onResponseError: handleCatalogError }}
        labelField='name'
        onChange={(_, option) => {
          setCategory(option?._id ?? null)
          setSubject(null)
          setCatalogError(false)
        }}
        service={categoryService.getCategoriesNames}
        textFieldProps={{ label: t('offerPage.labels.category') }}
        value={category}
        valueField='_id'
      />
      <AsyncAutocomplete<SubjectNameInterface>
        axiosProps={{ onResponseError: handleCatalogError }}
        disabled={!category}
        fetchCondition={Boolean(category)}
        key={category}
        labelField='name'
        onChange={(_, option) => setSubject(option?._id ?? null)}
        service={getSubjects}
        textFieldProps={{ label: t('offerPage.labels.subject') }}
        value={subject}
        valueField='_id'
      />
      <AppTextField
        defaultValue=''
        label={t('common.labels.level')}
        name='proficiencyLevel'
        required
        select
        withHelperText={false}
      >
        {Object.values(ProficiencyLevelEnum).map((level) => (
          <MenuItem key={level} value={level}>
            {level}
          </MenuItem>
        ))}
      </AppTextField>
      <AppTextField
        defaultValue=''
        label={t('offerPage.labels.language')}
        name='language'
        required
        select
        withHelperText={false}
      >
        {Object.values(LanguagesEnum).map((language) => (
          <MenuItem key={language} value={language}>
            {language}
          </MenuItem>
        ))}
      </AppTextField>
      <AppTextField
        inputProps={{ min: 0, step: 0.01 }}
        label={t('common.uahSlashHour')}
        name='price'
        required
        type='number'
        withHelperText={false}
      />
      <AppTextField
        label={t(`offerPage.labels.describe.${role}`)}
        minRows={3}
        multiline
        name='description'
        required
        withHelperText={false}
      />
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
        <AppButton disabled={submitting || !category || !subject} type='submit'>
          {t(`offerPage.createOffer.buttonTitles.${role}`)}
        </AppButton>
        <AppButton onClick={onClose} variant={ButtonVariantEnum.Tonal}>
          {t('common.cancel')}
        </AppButton>
      </Box>
    </Box>
  )
}

export default CreateOfferForm
