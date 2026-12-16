import { useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import GridViewIcon from '@mui/icons-material/GridView'
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted'

import AppPagination from '~/components/app-pagination/AppPagination'
import AppContentSwitcher from '~/components/app-content-switcher/AppContentSwitcher'
import Loader from '~/components/loader/Loader'
import PageWrapper from '~/components/page-wrapper/PageWrapper'
import OfferCards, {
  OfferView
} from '~/containers/find-offer/offer-cards/OfferCards'
import usePagination from '~/hooks/table/use-pagination'
import useAxios from '~/hooks/use-axios'
import { useAppSelector } from '~/hooks/use-redux'
import { OfferService } from '~/services/offer-service'
import { GetOffersResponse, Offer, UserRoleEnum } from '~/types'
import { getOpositeRole } from '~/utils/helper-functions'
import { styles } from '~/pages/find-offers/FindOffers.styles'

const pageSize = 12
const emptyOffers: GetOffersResponse = { items: [], count: 0 }

interface OfferResultsProps {
  authorRole: Offer['authorRole']
  view: OfferView
}

const OfferResults = ({ authorRole, view }: OfferResultsProps) => {
  const { t } = useTranslation()
  const { page, handleChangePage } = usePagination()

  const getOffers = useCallback(
    () =>
      OfferService.getOffers({
        authorRole,
        limit: pageSize,
        skip: (page - 1) * pageSize
      }),
    [authorRole, page]
  )
  const { response, loading, error } = useAxios({
    service: getOffers,
    defaultResponse: emptyOffers
  })

  if (loading) return <Loader pageLoad />
  if (error) return <Alert severity='error'>{t('errors.UNKNOWN_ERROR')}</Alert>
  if (!response.items.length) {
    return <Typography>{t('findOffers.notFound.description')}</Typography>
  }

  return (
    <>
      <OfferCards offers={response.items} view={view} />
      <AppPagination
        onChange={handleChangePage}
        page={page}
        pageCount={Math.ceil(response.count / pageSize)}
      />
    </>
  )
}

const FindOffers = () => {
  const { t } = useTranslation()
  const { userRole } = useAppSelector((state) => state.appMain)
  const [view, setView] = useState<OfferView>('list')
  const [authorRole, setAuthorRole] = useState(() => getOpositeRole(userRole))
  const showStudentRequests = authorRole === UserRoleEnum.Student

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
      <Box sx={styles.roleSwitcher}>
        <AppContentSwitcher
          active={showStudentRequests}
          ariaLabel={t('findOffers.topMenu.studentsRequests')}
          checkedSide='right'
          onChange={() =>
            setAuthorRole((currentRole) => getOpositeRole(currentRole))
          }
          switchOptions={{
            left: { text: t('findOffers.topMenu.tutorsOffers') },
            right: { text: t('findOffers.topMenu.studentsRequests') }
          }}
          typographyVariant='subtitle2'
        />
      </Box>
      <OfferResults authorRole={authorRole} key={authorRole} view={view} />
    </PageWrapper>
  )
}

export default FindOffers
