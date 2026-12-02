import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import { useEffect } from 'react'
import useAxios from '~/hooks/use-axios'
//import locationService from '~/services/location-service'

import { countries, getCitiesByCountry } from '~/services/location-mock'

import { styles } from '~/containers/tutor-home-page/general-info-step/GeneralInfoStep.styles'
import { useAppSelector } from '~/hooks/use-redux'
import { useStepContext } from '~/context/step-context'
import { userService } from '~/services/user-service'
import generalInfoImage from '~/assets/img/login-dialog/login.svg'

const GeneralInfoStep = ({
  btnsBox,
  stepLabel,
  isUserFetched,
  setIsUserFetched
}) => {
  const { userId, userRole } = useAppSelector((state) => state.appMain)
  const { stepData, handleStepData } = useStepContext()
  const country = stepData.generalInfo.data.country
  const city = stepData.generalInfo.data.city
  const availableCities = getCitiesByCountry(country)
  const professionalSummary = stepData.generalInfo.data.professionalSummary

  const { response: user, fetchData: fetchUser } = useAxios({
    service: ({ userId, userRole }) =>
      userService.getUserById(userId, userRole),
    fetchOnMount: false,
    defaultResponse: null
  })

  useEffect(() => {
    if (!isUserFetched && userId && userRole) {
      fetchUser({ userId, userRole })
      setIsUserFetched(true)
    }
  }, [isUserFetched, userId, userRole, fetchUser, setIsUserFetched])

  useEffect(() => {
    if (!user) return

    const currentData = stepData.generalInfo.data

    if (
      currentData.firstName === user.firstName &&
      currentData.lastName === user.lastName
    ) {
      return
    }

    handleStepData(
      stepLabel,
      {
        ...currentData,
        firstName: user.firstName,
        lastName: user.lastName
      },
      stepData.generalInfo.errors
    )
  }, [
    user,
    stepData.generalInfo.data,
    stepData.generalInfo.errors,
    handleStepData,
    stepLabel
  ])

  //const { response: countries, loading: countriesLoading } = useAxios({
  //service: locationService.getCountries,
  // defaultResponse: []
  //})

  return (
    <Box sx={styles.container}>
      <Box sx={styles.content}>
        <Box sx={styles.mobileHeader}>
          <Typography variant='h6'>General information</Typography>
          <Typography>
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
            sint.
          </Typography>
        </Box>

        <Box sx={styles.imageContainer}>
          <Box
            alt='Student illustration'
            component='img'
            src={generalInfoImage}
            sx={styles.image}
          />
        </Box>

        <Box sx={styles.formContainer}>
          <Box sx={styles.nameFieldsContainer}>
            <TextField
              InputProps={{ readOnly: true }}
              fullWidth
              label='First Name*'
              value={stepData.generalInfo.data.firstName}
            />

            <TextField
              InputProps={{ readOnly: true }}
              fullWidth
              label='Last Name*'
              value={stepData.generalInfo.data.lastName}
            />
          </Box>

          <Box sx={styles.selectorsContainer}>
            <TextField
              SelectProps={{
                displayEmpty: true,
                renderValue: (selected) =>
                  selected
                    ? countries.find((item) => item.iso2 === selected)?.name
                    : ''
              }}
              fullWidth
              label='Country'
              onChange={(event) => {
                handleStepData(
                  stepLabel,
                  {
                    ...stepData.generalInfo.data,
                    country: event.target.value,
                    city: ''
                  },
                  stepData.generalInfo.errors
                )
              }}
              select
              value={country}
            >
              {countries.map((country) => (
                <MenuItem key={country.iso2} value={country.iso2}>
                  {country.name}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              SelectProps={{
                displayEmpty: true,
                renderValue: (selected) => selected || ''
              }}
              disabled={!country}
              fullWidth
              label='City'
              onChange={(event) => {
                handleStepData(
                  stepLabel,
                  {
                    ...stepData.generalInfo.data,
                    city: event.target.value
                  },
                  stepData.generalInfo.errors
                )
              }}
              select
              value={city}
            >
              {availableCities.map((city) => (
                <MenuItem key={city} value={city}>
                  {city}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <TextField
            inputProps={{ maxLength: 70 }}
            label='Describe in short your professional status'
            minRows={3}
            multiline
            onChange={(event) => {
              handleStepData(
                stepLabel,
                {
                  ...stepData.generalInfo.data,
                  professionalSummary: event.target.value
                },
                stepData.generalInfo.errors
              )
            }}
            value={professionalSummary}
          />

          <Typography>{professionalSummary.length}/70</Typography>

          <Typography>Inputs with the * sign are required</Typography>
        </Box>
      </Box>

      {btnsBox}
    </Box>
  )
}

export default GeneralInfoStep
