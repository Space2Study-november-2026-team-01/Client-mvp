import { useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'

import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

import AppToolbar from '~/components/app-toolbar/AppToolbar'
import DirectionLink from '~/components/direction-link/DirectionLink'
import PageWrapper from '~/components/page-wrapper/PageWrapper'
import SearchAutocomplete from '~/components/search-autocomplete/SearchAutocomplete'
import TitleWithDescription from '~/components/title-with-description/TitleWithDescription'
import { authRoutes } from '~/router/constants/authRoutes'
import { styles } from '~/pages/categories/Categories.styles'

const Categories = () => {
  const [search, setSearch] = useState('')
  const { t } = useTranslation()

  return (
    <PageWrapper>
      <Box sx={styles.section}>
        <TitleWithDescription
          description={t('categoriesPage.description')}
          style={styles.titleWithDescription}
          title={t('categoriesPage.title')}
        />
        <Box sx={styles.navigation}>
          <DirectionLink
            after={<ArrowForwardIcon fontSize='small' />}
            linkTo={authRoutes.findOffers.path}
            title={t('categoriesPage.showAllOffers')}
          />
        </Box>
        <AppToolbar sx={styles.searchToolbar}>
          <SearchAutocomplete
            options={[]}
            search={search}
            setSearch={setSearch}
            textFieldProps={{
              placeholder: t('categoriesPage.searchLabel')
            }}
          />
        </AppToolbar>
        <Typography sx={styles.searchHint}>
          <Trans
            components={{
              category: <Box component='span' sx={styles.searchHintEmphasis} />,
              subject: <Box component='span' sx={styles.searchHintEmphasis} />
            }}
            i18nKey='categoriesPage.searchHint'
          />
        </Typography>
      </Box>
    </PageWrapper>
  )
}

export default Categories
