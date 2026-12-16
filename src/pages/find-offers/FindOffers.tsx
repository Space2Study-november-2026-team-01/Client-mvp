import { useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import GridViewIcon from '@mui/icons-material/GridView'
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted'

import AppCard from '~/components/app-card/AppCard'
import AppPagination from '~/components/app-pagination/AppPagination'
import Loader from '~/components/loader/Loader'
import PageWrapper from '~/components/page-wrapper/PageWrapper'
import usePagination from '~/hooks/table/use-pagination'
import useAxios from '~/hooks/use-axios'
import { OfferService } from '~/services/offer-service'
import { GetOffersResponse } from '~/types'
import { styles } from '~/pages/find-offers/FindOffers.styles'

type OfferView = 'list' | 'grid'

const pageSize = 12
const emptyOffers: GetOffersResponse = { items: [], count: 0 }

const FindOffers = () => {
  const { t } = useTranslation()
  const [view, setView] = useState<OfferView>('list')
  const { page, handleChangePage } = usePagination()

  const getOffers = useCallback(
    () =>
      OfferService.getOffers({ limit: pageSize, skip: (page - 1) * pageSize }),
    [page]
  )
  const { response, loading, error } = useAxios({
    service: getOffers,
    defaultResponse: emptyOffers
  })

  return (
    <PageWrapper>
      <Box sx={styles.toolbar}>
        <Typography component='h1' variant='h4'>
          {t('findOffers.titleWithDescription.title')}
        </Typography>
        <ToggleButtonGroup
          aria-label={t('findOffers.viewSwitcher.label')}
          exclusive
          onChange={(_, nextView: OfferView | null) => {
            if (nextView) setView(nextView)
          }}
          sx={styles.viewSwitcher}
          value={view}
        >
          <ToggleButton
            aria-label={t('findOffers.viewSwitcher.list')}
            value='list'
          >
            <FormatListBulletedIcon />
          </ToggleButton>
          <ToggleButton
            aria-label={t('findOffers.viewSwitcher.grid')}
            value='grid'
          >
            <GridViewIcon />
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
      {loading ? (
        <Loader pageLoad />
      ) : error ? (
        <Alert severity='error'>{t('errors.UNKNOWN_ERROR')}</Alert>
      ) : response.items.length ? (
        <Box
          aria-label={t('findOffers.titleWithDescription.title')}
          data-view={view}
          role='list'
          sx={[styles.list, view === 'grid' && styles.grid]}
        >
          {response.items.map(({ _id, title, description, author }) => (
            <AppCard key={_id} role='listitem' sx={styles.card}>
              <Typography component='h2' variant='h6'>
                {title}
              </Typography>
              {author && (
                <Typography color='text.secondary' variant='body2'>
                  {author.firstName} {author.lastName}
                </Typography>
              )}
              <Typography>{description}</Typography>
            </AppCard>
          ))}
        </Box>
      ) : (
        <Typography>{t('findOffers.notFound.description')}</Typography>
      )}
      <AppPagination
        onChange={handleChangePage}
        page={page}
        pageCount={Math.ceil(response.count / pageSize)}
      />
    </PageWrapper>
  )
}

export default FindOffers
