import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState
} from 'react'
import { useTranslation } from 'react-i18next'

import AppTextField from '~/components/app-text-field/AppTextField'
import AsyncAutocomplete from '~/components/async-autocomlete/AsyncAutocomplete'
import { useStepContext } from '~/context/step-context'
import img from '~/assets/img/tutor-home-page/become-tutor/general-info.svg'
import { locationService } from '~/services/location-service'
import {
  SUMMARY_MAX,
  buildGeneralInfoErrors
} from '~/containers/tutor-home-page/general-info-step/general-info-validation'
import { styles } from '~/containers/tutor-home-page/general-info-step/GeneralInfoStep.styles'

const russianLetters = /[ыэъё]/i

const placeLabel = (option, ukrainianUi) => {
  if (!option || typeof option !== 'object') {
    return option ? String(option) : ''
  }

  const english = option.name || ''
  const ukrainian =
    option.nameUk &&
    option.nameUk !== english &&
    !russianLetters.test(option.nameUk)
      ? option.nameUk
      : ''

  if (!ukrainian) {
    return english
  }

  return ukrainianUi ? `${ukrainian} (${english})` : `${english} (${ukrainian})`
}

const placeName = (option, ukrainianUi) => {
  if (!option) {
    return null
  }

  if (ukrainianUi && option.nameUk && !russianLetters.test(option.nameUk)) {
    return option.nameUk
  }

  return option.name ?? null
}

const placeFilter = (options, state) => {
  const query = state.inputValue.trim().toLocaleLowerCase('uk')

  if (!query) {
    return options
  }

  return options.filter((option) =>
    [option?.name, option?.nameUk]
      .filter((name) => name && !russianLetters.test(name))
      .some((name) => name.toLocaleLowerCase('uk').includes(query))
  )
}

const emptyForm = {
  firstName: '',
  lastName: '',
  country: null,
  countryCode: null,
  city: null,
  cityId: null,
  professionalSummary: ''
}

const GeneralInfoStep = ({ btnsBox, stepLabel }) => {
  const { t, i18n } = useTranslation()
  const ukrainianUi = i18n?.language?.startsWith('ua')
  const { stepData, handleStepData, validationAttempt, setGeneralInfoActive } =
    useStepContext()
  const saved = stepData[stepLabel]?.data
  const [form, setForm] = useState(() => ({
    ...emptyForm,
    ...saved,
    firstName: saved?.firstName ?? '',
    lastName: saved?.lastName ?? '',
    professionalSummary: saved?.professionalSummary ?? ''
  }))
  const [touched, setTouched] = useState({})
  const [locationError, setLocationError] = useState({
    country: '',
    city: ''
  })

  useLayoutEffect(() => {
    setGeneralInfoActive(true)

    return () => setGeneralInfoActive(false)
  }, [setGeneralInfoActive])

  const revealed = validationAttempt > 0
  const allErrors = useMemo(() => buildGeneralInfoErrors(form), [form])
  const shownErrors = useMemo(
    () => ({
      firstName: revealed || touched.firstName ? allErrors.firstName : '',
      lastName: revealed || touched.lastName ? allErrors.lastName : '',
      country: revealed || touched.country ? allErrors.country : '',
      city: revealed || touched.city ? allErrors.city : '',
      professionalSummary:
        revealed || touched.professionalSummary
          ? allErrors.professionalSummary
          : ''
    }),
    [allErrors, revealed, touched]
  )

  useEffect(() => {
    handleStepData(stepLabel, form, shownErrors)
  }, [handleStepData, stepLabel, form, shownErrors])

  const touch = (field) => {
    setTouched((current) => ({ ...current, [field]: true }))
  }

  const updateForm = (patch) => {
    setForm((current) => ({ ...current, ...patch }))
  }

  const getCities = useCallback(() => {
    if (!form.countryCode) {
      return Promise.resolve({ data: [] })
    }

    return locationService.getCities(form.countryCode)
  }, [form.countryCode])

  const visibleError = (field) =>
    shownErrors[field] ? t(shownErrors[field]) : ''

  const locationHelper = (field) =>
    visibleError(field) ||
    (locationError[field] ? t(locationError[field]) : ' ')

  const locationRequest = (field) => ({
    onResponse: () =>
      setLocationError((current) => ({ ...current, [field]: '' })),
    onResponseError: () =>
      setLocationError((current) => ({
        ...current,
        [field]: 'becomeTutor.generalInfo.loadError'
      }))
  })

  const handleCountryChange = (_, option) => {
    updateForm({
      country: placeName(option, ukrainianUi),
      countryCode: option?.iso2 ?? null,
      city: null,
      cityId: null
    })
    touch('country')
    touch('city')
  }

  const handleCityChange = (_, option) => {
    updateForm({
      city: placeName(option, ukrainianUi),
      cityId: option?.id ?? null
    })
    touch('city')
  }

  return (
    <Box sx={styles.container}>
      <Box sx={styles.imgContainer}>
        <Box alt='' component='img' src={img} sx={styles.img} />
      </Box>
      <Box sx={styles.rigthBox}>
        <Box sx={styles.fieldsBox}>
          <Box>
            <Typography>{t('becomeTutor.generalInfo.title')}</Typography>
            <Typography sx={styles.helper} variant='caption'>
              {t('becomeTutor.generalInfo.helperText')}
            </Typography>
          </Box>
          <AppTextField
            errorMsg={visibleError('firstName')}
            fullWidth
            label={t('common.labels.firstName')}
            onBlur={() => touch('firstName')}
            onChange={(event) => {
              updateForm({ firstName: event.target.value })
              touch('firstName')
            }}
            required
            value={form.firstName}
          />
          <AppTextField
            errorMsg={visibleError('lastName')}
            fullWidth
            label={t('common.labels.lastName')}
            onBlur={() => touch('lastName')}
            onChange={(event) => {
              updateForm({ lastName: event.target.value })
              touch('lastName')
            }}
            required
            value={form.lastName}
          />
          <AsyncAutocomplete
            axiosProps={locationRequest('country')}
            fetchCondition
            fetchOnFocus={!form.countryCode}
            filterOptions={placeFilter}
            getOptionLabel={(option) => placeLabel(option, ukrainianUi)}
            labelField='name'
            onBlur={() => touch('country')}
            onChange={handleCountryChange}
            service={locationService.getCountries}
            sx={{ width: '100%' }}
            textFieldProps={{
              label: t('common.labels.country'),
              required: true,
              error: Boolean(visibleError('country') || locationError.country),
              helperText: locationHelper('country')
            }}
            value={form.countryCode}
            valueField='iso2'
          />
          <AsyncAutocomplete
            axiosProps={locationRequest('city')}
            disabled={!form.countryCode}
            fetchCondition={Boolean(form.countryCode)}
            fetchOnFocus={!form.city}
            filterOptions={placeFilter}
            getOptionLabel={(option) => placeLabel(option, ukrainianUi)}
            key={form.countryCode ?? 'no-country'}
            labelField='name'
            onBlur={() => touch('city')}
            onChange={handleCityChange}
            service={getCities}
            sx={{ width: '100%' }}
            textFieldProps={{
              label: t('common.labels.city'),
              required: true,
              error: Boolean(visibleError('city') || locationError.city),
              helperText: locationHelper('city')
            }}
            value={form.cityId}
            valueField='id'
          />
          <Box sx={styles.summary}>
            <AppTextField
              errorMsg={visibleError('professionalSummary')}
              fullWidth
              inputProps={{ maxLength: SUMMARY_MAX }}
              label={t('becomeTutor.generalInfo.textFieldLabel')}
              multiline
              onChange={(event) => {
                updateForm({
                  professionalSummary: event.target.value.slice(0, SUMMARY_MAX)
                })
              }}
              rows={2}
              sx={styles.summaryField}
              value={form.professionalSummary}
              withHelperText={false}
            />
            <Typography sx={styles.counter} variant='caption'>
              {`${form.professionalSummary.length}/${SUMMARY_MAX}`}
            </Typography>
          </Box>
        </Box>
        {btnsBox}
      </Box>
    </Box>
  )
}

export default GeneralInfoStep
