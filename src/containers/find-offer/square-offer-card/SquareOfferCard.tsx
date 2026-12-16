import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder'
import BookmarkIcon from '@mui/icons-material/Bookmark'
import StarIcon from '@mui/icons-material/Star'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

import AppButton from '~/components/app-button/AppButton'
import AppCard from '~/components/app-card/AppCard'
import SubjectLevelWithLabels from '~/components/subject-level-with-labels/SubjectLevelWithLabels'
import UserProfileInfo from '~/components/user-profile-info/UserProfileInfo'
import { useModalContext } from '~/context/modal-context'
import { useAppSelector } from '~/hooks/use-redux'
import { ButtonVariantEnum, Offer } from '~/types'
import { styles } from '~/containers/find-offer/square-offer-card/SquareOfferCard.styles'

const SquareOfferCard = ({ offer }: { offer: Offer }) => {
  const { t, i18n } = useTranslation()
  const { openModal } = useModalContext()
  const userId = useAppSelector((state) => state.appMain.userId)
  const bookmarkKey = `s2s:offer-bookmark:${userId}:${offer._id}`
  const [bookmarked, setBookmarked] = useState(
    () => localStorage.getItem(bookmarkKey) === 'true'
  )
  const {
    author,
    authorRole,
    description,
    languages,
    price,
    proficiencyLevel,
    subject,
    title
  } = offer
  const rating = author?.averageRating?.[authorRole]
  const reviewCount = author?.totalReviews?.[authorRole]
  const priceFormat = new Intl.NumberFormat(i18n?.language, {
    maximumFractionDigits: 2
  })
  const ratingFormat = new Intl.NumberFormat(i18n?.language, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  })

  const toggleBookmark = () => {
    if (bookmarked) localStorage.removeItem(bookmarkKey)
    else localStorage.setItem(bookmarkKey, 'true')
    setBookmarked(!bookmarked)
  }

  const showDetails = () => {
    openModal({
      component: (
        <Box sx={styles.modal}>
          <Typography
            component='h2'
            id='square-offer-details-title'
            variant='h5'
          >
            {title}
          </Typography>
          <Typography sx={styles.description}>{description}</Typography>
        </Box>
      ),
      paperProps: { 'aria-labelledby': 'square-offer-details-title' }
    })
  }

  return (
    <AppCard role='listitem' sx={styles.card}>
      <Box sx={styles.header}>
        {author && (
          <UserProfileInfo
            _id={author._id}
            firstName={author.firstName}
            languages={languages?.length ? languages : undefined}
            lastName={author.lastName}
            photo={author.photo}
            role={authorRole}
            sx={styles.profile}
          />
        )}
        <IconButton
          aria-label={t('findOffers.squareCard.bookmark')}
          aria-pressed={bookmarked}
          onClick={toggleBookmark}
          sx={styles.bookmark}
        >
          {bookmarked ? <BookmarkIcon /> : <BookmarkBorderIcon />}
        </IconButton>
      </Box>
      <Typography component='h2' sx={styles.title} variant='h6'>
        {title}
      </Typography>
      <Divider />
      {subject?.name && proficiencyLevel?.length > 0 && (
        <SubjectLevelWithLabels
          proficiencyLevel={proficiencyLevel}
          subject={subject.name}
        />
      )}
      <Box sx={styles.stats}>
        {typeof price === 'number' && (
          <Box>
            <Typography variant='h6'>
              {priceFormat.format(price)} {t('common.uah')}
            </Typography>
            <Typography color='text.secondary' variant='caption'>
              /{t('common.hour')}
            </Typography>
          </Box>
        )}
        {(rating !== undefined || reviewCount !== undefined) && (
          <Box sx={styles.rating}>
            {rating !== undefined && (
              <Box sx={styles.ratingValue}>
                <StarIcon
                  aria-hidden='true'
                  fontSize='small'
                  sx={styles.star}
                />
                <Typography variant='h6'>
                  {ratingFormat.format(rating)}
                </Typography>
              </Box>
            )}
            {reviewCount !== undefined && (
              <Typography color='text.secondary' variant='caption'>
                {t('tutorProfilePage.reviews.reviewsCount', {
                  count: reviewCount
                })}
              </Typography>
            )}
          </Box>
        )}
      </Box>
      <Box sx={styles.actions}>
        <AppButton fullWidth onClick={showDetails}>
          {t('common.labels.viewDetails')}
        </AppButton>
        <Tooltip title={t('findOffers.squareCard.messagingUnavailable')}>
          <span>
            <AppButton disabled fullWidth variant={ButtonVariantEnum.Tonal}>
              {t('common.labels.sendMessage')}
            </AppButton>
          </span>
        </Tooltip>
      </Box>
    </AppCard>
  )
}

export default SquareOfferCard
