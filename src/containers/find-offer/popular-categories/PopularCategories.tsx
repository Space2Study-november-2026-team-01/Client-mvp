import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

import AppButton from '~/components/app-button/AppButton'
import AppCard from '~/components/app-card/AppCard'
import Loader from '~/components/loader/Loader'
import useAxios from '~/hooks/use-axios'
import { useAppSelector } from '~/hooks/use-redux'
import { authRoutes } from '~/router/constants/authRoutes'
import { categoryService } from '~/services/category-service'
import {
  ButtonVariantEnum,
  CategoryInterface,
  ItemsWithCount,
  SortEnum
} from '~/types'
import { getOpositeRole } from '~/utils/helper-functions'
import {
  defaultAppearance,
  popularCategories
} from '~/containers/find-offer/popular-categories/PopularCategories.constants'
import { styles } from '~/containers/find-offer/popular-categories/PopularCategories.styles'

const categoryLimit = popularCategories.length
const emptyCategories: ItemsWithCount<CategoryInterface> = {
  count: 0,
  items: []
}
const getPopularCategories = () =>
  categoryService.getCategories({
    limit: categoryLimit,
    sort: { orderBy: 'totalOffers', order: SortEnum.Desc }
  })

const PopularCategories = () => {
  const { t } = useTranslation()
  const { userRole } = useAppSelector((state) => state.appMain)
  const offerRole = getOpositeRole(userRole)
  const { response, loading } = useAxios({
    defaultResponse: emptyCategories,
    service: getPopularCategories
  })

  const categories = response.items.length
    ? [...response.items]
        .sort(
          (left, right) =>
            (right.totalOffers?.[offerRole] ?? 0) -
            (left.totalOffers?.[offerRole] ?? 0)
        )
        .slice(0, categoryLimit)
        .map(({ _id, name, totalOffers }) => ({
          key: _id,
          name,
          count: totalOffers?.[offerRole],
          appearance:
            popularCategories.find(
              (category) => category.name.toLowerCase() === name.toLowerCase()
            ) ?? defaultAppearance
        }))
    : popularCategories.map((category) => ({
        key: category.key,
        name: t(`findOffers.popularCategories.names.${category.key}`),
        count: undefined,
        appearance: category
      }))

  return (
    <Box
      aria-labelledby='popular-categories-title'
      component='section'
      sx={styles.section}
    >
      <Typography
        component='h2'
        id='popular-categories-title'
        sx={styles.title}
        variant='h5'
      >
        {t('common.popularCategories')}
      </Typography>
      {loading ? (
        <Loader size={40} />
      ) : (
        <Box sx={styles.grid}>
          {categories.map(
            ({
              key,
              name,
              count,
              appearance: { icon: Icon, color, background }
            }) => (
              <AppCard
                key={key}
                link={authRoutes.categories.path}
                sx={styles.card}
              >
                <Box
                  aria-hidden='true'
                  sx={{ ...styles.icon, bgcolor: background, color }}
                >
                  <Icon fontSize='small' />
                </Box>
                <Box sx={styles.details}>
                  <Typography color='text.primary' variant='subtitle1'>
                    {name}
                  </Typography>
                  {count !== undefined && (
                    <Typography color='text.secondary' variant='body2'>
                      {t('findOffers.popularCategories.offerCount', { count })}
                    </Typography>
                  )}
                </Box>
              </AppCard>
            )
          )}
        </Box>
      )}
      <Box sx={styles.action}>
        <AppButton
          component={Link}
          to={authRoutes.categories.path}
          variant={ButtonVariantEnum.Tonal}
        >
          {t('findOffers.popularCategories.viewAll')}
        </AppButton>
      </Box>
    </Box>
  )
}

export default PopularCategories
