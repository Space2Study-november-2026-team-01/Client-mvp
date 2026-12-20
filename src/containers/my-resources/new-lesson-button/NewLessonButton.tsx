import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import AddIcon from '@mui/icons-material/Add'
import { SxProps, Theme } from '@mui/material/styles'

import AppButton from '~/components/app-button/AppButton'
import { authRoutes } from '~/router/constants/authRoutes'

interface NewLessonButtonProps {
  sx?: SxProps<Theme>
}

const NewLessonButton = ({ sx }: NewLessonButtonProps) => {
  const { t } = useTranslation()

  return (
    <AppButton
      component={Link}
      endIcon={<AddIcon />}
      sx={sx}
      to={authRoutes.myResources.newLesson.path}
    >
      {t('button.newLesson')}
    </AppButton>
  )
}

export default NewLessonButton
