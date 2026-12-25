import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

import AppButton from '~/components/app-button/AppButton'
import TitleWithDescription from '~/components/title-with-description/TitleWithDescription'
import { howItWorksCards } from '~/containers/student-home-page/student-how-it-works/HowItWorksCards'
import { authRoutes } from '~/router/constants/authRoutes'
import { studentRoutes } from '~/router/constants/studentRoutes'
import { SizeEnum } from '~/types'

import { styles } from '~/containers/student-home-page/student-how-it-works/HowItWorks.styles'

const HowItWorks = () => {
  const { t } = useTranslation()

  return (
    <Box
      className='section'
      id={studentRoutes.navBar.howItWorks.route}
      sx={styles.container}
    >
      <TitleWithDescription
        description={t('studentHomePage.howItWorks.description')}
        style={styles.titleWithDescription}
        title={t('studentHomePage.howItWorks.title')}
      />
      <Box sx={styles.cards}>
        {howItWorksCards.map(({ image, title, description }) => (
          <Box key={title} sx={styles.card}>
            <Box alt='' component='img' src={image} sx={styles.image} />
            <Typography sx={styles.cardTitle}>{t(title)}</Typography>
            <Typography sx={styles.cardDescription}>
              {t(description)}
            </Typography>
          </Box>
        ))}
      </Box>
      <AppButton
        component={Link}
        size={SizeEnum.ExtraLarge}
        sx={styles.button}
        to={authRoutes.findOffers.path}
      >
        {t('studentHomePage.findTutorBlock.button')}
      </AppButton>
    </Box>
  )
}

export default HowItWorks
