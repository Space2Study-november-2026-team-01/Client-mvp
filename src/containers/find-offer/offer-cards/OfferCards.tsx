import { useTranslation } from 'react-i18next'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

import AppCard from '~/components/app-card/AppCard'
import SubjectLevelWithLabels from '~/components/subject-level-with-labels/SubjectLevelWithLabels'
import UserProfileInfo from '~/components/user-profile-info/UserProfileInfo'
import SquareOfferCard from '~/containers/find-offer/square-offer-card/SquareOfferCard'
import { Offer } from '~/types'
import { styles } from '~/containers/find-offer/offer-cards/OfferCards.styles'

export type OfferView = 'list' | 'grid'

interface OfferCardsProps {
  offers: Offer[]
  view: OfferView
}

const OfferCards = ({ offers, view }: OfferCardsProps) => {
  const { t, i18n } = useTranslation()
  const isList = view === 'list'
  const priceFormat = new Intl.NumberFormat(i18n?.language, {
    maximumFractionDigits: 2
  })

  return (
    <Box
      aria-label={t('findOffers.titleWithDescription.title')}
      data-view={view}
      role='list'
      sx={[styles.container, !isList && styles.grid]}
    >
      {offers.map((offer) => {
        if (!isList) return <SquareOfferCard key={offer._id} offer={offer} />

        const { author, authorRole, subject, proficiencyLevel, languages } =
          offer

        return (
          <AppCard
            key={offer._id}
            role='listitem'
            sx={[styles.card, styles.inlineCard]}
          >
            {author && (
              <Box sx={styles.profile}>
                <UserProfileInfo
                  _id={author._id}
                  firstName={author.firstName}
                  languages={languages?.length ? languages : undefined}
                  lastName={author.lastName}
                  photo={author.photo}
                  rating={author.averageRating?.[authorRole]}
                  reviewsCount={author.totalReviews?.[authorRole]}
                  role={authorRole}
                  sx={styles.inlineProfile}
                />
              </Box>
            )}
            <Box sx={styles.details}>
              <Typography component='h2' variant='h6'>
                {offer.title}
              </Typography>
              {subject?.name && proficiencyLevel?.length > 0 && (
                <SubjectLevelWithLabels
                  proficiencyLevel={proficiencyLevel}
                  subject={subject.name}
                />
              )}
              {offer.description && (
                <Typography color='text.secondary' variant='body2'>
                  {offer.description}
                </Typography>
              )}
            </Box>
            {typeof offer.price === 'number' && (
              <Typography component='p' sx={styles.price} variant='subtitle1'>
                {priceFormat.format(offer.price)} {t('common.uahSlashHour')}
              </Typography>
            )}
          </AppCard>
        )
      })}
    </Box>
  )
}

export default OfferCards
