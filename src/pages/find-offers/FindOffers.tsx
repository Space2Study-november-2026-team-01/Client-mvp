import { useTranslation } from 'react-i18next'
import Typography from '@mui/material/Typography'

import PageWrapper from '~/components/page-wrapper/PageWrapper'
import PopularCategories from '~/containers/find-offer/popular-categories/PopularCategories'

const FindOffers = () => {
  const { t } = useTranslation()

  return (
    <PageWrapper>
      <Typography component='h1' variant='h4'>
        {t('findOffers.titleWithDescription.title')}
      </Typography>
      <PopularCategories />
    </PageWrapper>
  )
}

export default FindOffers
