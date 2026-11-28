import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'

import useForm from '~/hooks/use-form'
import useConfirm from '~/hooks/use-confirm'

import studentImg from '~/assets/img/signup-dialog/student.svg'
import tutorImg from '~/assets/img/signup-dialog/tutor.svg'

import SignupForm from '~/containers/guest-home-page/signup-form/SignupForm'
import GoogleLogin from '~/containers/guest-home-page/google-login/GoogleLogin'
import Logo from '~/containers/logo/Logo'

import {
  agree,
  confirmPassword,
  email,
  firstName,
  lastName,
  password
} from '~/utils/validations/signup'
import styles from '~/containers/guest-home-page/signup-dialog/SignupDialog.styles'

const roleImages = {
  student: studentImg,
  tutor: tutorImg
}

const SignupDialog = ({ type }) => {
  const { t } = useTranslation()
  const { setNeedConfirmation } = useConfirm()

  const {
    handleSubmit,
    handleInputChange,
    handleBlur,
    handleNonInputValueChange,
    data,
    errors
  } = useForm({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      agree: false
    },
    validations: {
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
      agree
    }
  })

  useEffect(() => {
    setNeedConfirmation(
      Boolean(
        data.firstName.trim() ||
        data.lastName.trim() ||
        data.email.trim() ||
        data.password.trim() ||
        data.confirmPassword.trim()
      )
    )
  }, [
    data.firstName,
    data.lastName,
    data.email,
    data.password,
    data.confirmPassword,
    setNeedConfirmation
  ])

  return (
    <Box sx={styles.root}>
      <Box sx={styles.mobileHeader}>
        <Logo sx={styles.logo} />
      </Box>
      <Box sx={styles.imgContainer}>
        <Box
          alt={type}
          component='img'
          src={roleImages[type]}
          sx={styles.img}
        />
      </Box>

      <Box sx={styles.formContainer}>
        <Typography sx={styles.title} variant='h4'>
          {t(`signup.head.${type}`)}
        </Typography>

        <Box sx={styles.form}>
          <SignupForm
            data={data}
            errors={errors}
            handleAgreeChange={handleNonInputValueChange}
            handleBlur={handleBlur}
            handleChange={handleInputChange}
            handleSubmit={handleSubmit}
          />
          <GoogleLogin buttonWidth='100%' role={type} type='signup' />
        </Box>
      </Box>
    </Box>
  )
}

export default SignupDialog
