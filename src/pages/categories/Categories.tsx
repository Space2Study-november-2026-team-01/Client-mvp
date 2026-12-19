import { useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'

import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

import AppButton from '~/components/app-button/AppButton'
import AppCard from '~/components/app-card/AppCard'
import AppToolbar from '~/components/app-toolbar/AppToolbar'
import DirectionLink from '~/components/direction-link/DirectionLink'
import NotFoundResults from '~/components/not-found-results/NotFoundResults'
import PageWrapper from '~/components/page-wrapper/PageWrapper'
import SearchAutocomplete from '~/components/search-autocomplete/SearchAutocomplete'
import TitleWithDescription from '~/components/title-with-description/TitleWithDescription'
import CreateSubjectModal from '~/containers/find-offer/create-new-subject/CreateNewSubject'
import { useModalContext } from '~/context/modal-context'
import { ButtonVariantEnum, SizeEnum } from '~/types'
import {
  categoriesPageSize,
  mockCategoryCards
} from '~/pages/categories/Categories.constants'
import { authRoutes } from '~/router/constants/authRoutes'
import { styles } from '~/pages/categories/Categories.styles'
import { styles as requestFormStyles } from '~/containers/find-offer/create-new-subject/CreateNewSubject.styles'

const Categories = () => {
  const [search, setSearch] = useState('')
  const [submittedSearch, setSubmittedSearch] = useState('')
  const [hasSubmittedSearch, setHasSubmittedSearch] = useState(false)
  const [isResultsOpen, setIsResultsOpen] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const { t } = useTranslation()
  const { openModal } = useModalContext()
  const matchingCategories = mockCategoryCards.filter((category) =>
    category.name.toLowerCase().includes(submittedSearch.toLowerCase())
  )

  const handleSearchSubmit = (value: string) => {
    const query = value.trim()
    setSubmittedSearch(query)
    setHasSubmittedSearch(Boolean(query))
    setIsResultsOpen(false)
    setIsExpanded(false)
  }

  const handleSearchInputChange = (value: string) => {
    const query = value.trim()
    setIsResultsOpen(Boolean(query))

    if (query !== submittedSearch) {
      setSubmittedSearch('')
      setHasSubmittedSearch(false)
      setIsExpanded(false)
    }
  }

  const handleOpenRequestForm = () =>
    openModal({
      component: <CreateSubjectModal />,
      paperProps: { sx: requestFormStyles.dialogPaper }
    })

  const shouldShowSearchHint =
    !hasSubmittedSearch || matchingCategories.length > 0

  const visibleCategories = isExpanded
    ? matchingCategories
    : matchingCategories.slice(0, categoriesPageSize)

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
            onClose={(_, reason) => {
              if (reason === 'escape' || reason === 'selectOption') {
                setIsResultsOpen(false)
              }
            }}
            onSearchInputChange={handleSearchInputChange}
            onSearchSubmit={handleSearchSubmit}
            open={isResultsOpen}
            options={matchingCategories.map((category) => category.name)}
            search={search}
            setSearch={setSearch}
            textFieldProps={{
              placeholder: t('categoriesPage.searchLabel')
            }}
          />
        </AppToolbar>
        {shouldShowSearchHint && (
          <Typography sx={styles.searchHint}>
            <Trans
              components={{
                category: (
                  <Box component='span' sx={styles.searchHintEmphasis} />
                ),
                subject: <Box component='span' sx={styles.searchHintEmphasis} />
              }}
              i18nKey='categoriesPage.searchHint'
            />
          </Typography>
        )}
        {matchingCategories.length ? (
          <>
            <Box sx={styles.categoriesGrid}>
              {visibleCategories.map((category) => (
                <AppCard
                  key={category.id}
                  link={`${authRoutes.subjects.path}?categoryId=${category.id}`}
                  sx={styles.categoryCard}
                >
                  <Box
                    sx={{
                      ...styles.categoryIcon,
                      backgroundColor: category.backgroundColor,
                      color: category.color
                    }}
                  >
                    {category.icon}
                  </Box>
                  <Box sx={styles.categoryDetails}>
                    <Typography sx={styles.categoryName}>
                      {category.name}
                    </Typography>
                    <Typography sx={styles.categoryOffers}>
                      234 {t('categoriesPage.offers')}
                    </Typography>
                  </Box>
                </AppCard>
              ))}
            </Box>
            {matchingCategories.length > categoriesPageSize && (
              <AppButton
                onClick={() => setIsExpanded((expanded) => !expanded)}
                size={SizeEnum.ExtraLarge}
                sx={styles.viewMoreButton}
                variant={ButtonVariantEnum.Tonal}
              >
                {t(
                  isExpanded
                    ? 'categoriesPage.viewLess'
                    : 'categoriesPage.viewMore'
                )}
              </AppButton>
            )}
          </>
        ) : (
          <NotFoundResults
            buttonText={t('categoriesPage.requestNewCategory')}
            description={t('categoriesPage.noResultsDescription')}
            onClick={handleOpenRequestForm}
          />
        )}
      </Box>
    </PageWrapper>
  )
}

export default Categories
