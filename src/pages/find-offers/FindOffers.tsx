import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Box from '@mui/material/Box'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { AxiosHeaders, AxiosResponse } from 'axios'

import PageWrapper from '~/components/page-wrapper/PageWrapper'
import AppToolbar from '~/components/app-toolbar/AppToolbar'
import AppSelect from '~/components/app-select/AppSelect'
import AsyncAutocomplete from '~/components/async-autocomlete/AsyncAutocomplete'
import SearchAutocomplete from '~/components/search-autocomplete/SearchAutocomplete'
import TitleWithDescription from '~/components/title-with-description/TitleWithDescription'
import DirectionLink from '~/components/direction-link/DirectionLink'
import { authRoutes } from '~/router/constants/authRoutes'
import { CategoryNameInterface, SizeEnum, SubjectNameInterface } from '~/types'
import { styles } from '~/pages/find-offers/FindOffers.styles'

const mockCategories: CategoryNameInterface[] = [
  { _id: 'mathematics', name: 'Mathematics' },
  { _id: 'languages', name: 'Languages' },
  { _id: 'computer-science', name: 'Computer Science' },
  { _id: 'music', name: 'Music' }
]

const mockSubjects: Record<string, SubjectNameInterface[]> = {
  mathematics: [
    { _id: 'algebra', name: 'Algebra' },
    { _id: 'geometry', name: 'Geometry' }
  ],
  languages: [
    { _id: 'english', name: 'English' },
    { _id: 'german', name: 'German' }
  ],
  'computer-science': [
    { _id: 'programming', name: 'Programming' },
    { _id: 'design', name: 'Design' }
  ],
  music: [
    { _id: 'guitar', name: 'Guitar' },
    { _id: 'piano', name: 'Piano' }
  ]
}

const mockTutorNames = [
  'Olena Smith',
  'John Doe',
  'Anna Kovalenko',
  'Michael Brown'
]

const sortOptions = [
  { value: 'newest', title: 'findOffers.sortTitles.newest' },
  { value: 'rating', title: 'findOffers.sortTitles.topRated' },
  { value: 'priceAsc', title: 'findOffers.sortTitles.priceAsc' },
  { value: 'priceDesc', title: 'findOffers.sortTitles.priceDesc' }
]

const mockAxiosResponse = <T,>(data: T): AxiosResponse<T> => ({
  data,
  status: 200,
  statusText: 'OK',
  headers: {},
  config: { headers: new AxiosHeaders() }
})

const getMockCategories = () =>
  Promise.resolve(mockAxiosResponse<CategoryNameInterface[]>(mockCategories))

const FindOffers = () => {
  const { t } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const [categoryId, setCategoryId] = useState(
    searchParams.get('categoryId') ?? ''
  )
  const [subjectId, setSubjectId] = useState(
    searchParams.get('subjectId') ?? ''
  )
  const [search, setSearch] = useState(searchParams.get('search') ?? '')
  const [sortBy, setSortBy] = useState('newest')

  useEffect(() => {
    const params = new URLSearchParams(searchParams)

    if (categoryId) params.set('categoryId', categoryId)
    else params.delete('categoryId')

    if (subjectId) params.set('subjectId', subjectId)
    else params.delete('subjectId')

    if (search) params.set('search', search)
    else params.delete('search')

    setSearchParams(params, { replace: true })
  }, [categoryId, search, searchParams, setSearchParams, subjectId])

  const getSubjectsByCategory = useCallback(
    () =>
      Promise.resolve(
        mockAxiosResponse<SubjectNameInterface[]>(
          mockSubjects[categoryId] ?? []
        )
      ),
    [categoryId]
  )

  const onCategoryChange = (
    _: React.SyntheticEvent,
    value: CategoryNameInterface | null
  ) => {
    setCategoryId(value?._id ?? '')
    setSubjectId('')
  }

  const onSubjectChange = (
    _: React.SyntheticEvent,
    value: SubjectNameInterface | null
  ) => {
    setSubjectId(value?._id ?? '')
  }

  return (
    <PageWrapper>
      <TitleWithDescription
        description={t('findOffers.titleWithDescription.description')}
        style={styles.titleWithDescription}
        title={t('findOffers.titleWithDescription.title')}
      />

      <Box sx={styles.navigation}>
        <DirectionLink
          before={<ArrowBackIcon fontSize={SizeEnum.Small} />}
          linkTo={authRoutes.categories.path}
          title={t('findOffers.backToAllCategories')}
        />
        <Box sx={styles.showAllOffersMobile}>
          <DirectionLink
            after={
              <ArrowForwardIcon aria-hidden='true' fontSize={SizeEnum.Small} />
            }
            title={t('categoriesPage.showAllOffers')}
          />
        </Box>
      </Box>

      <AppToolbar sx={styles.searchToolbar}>
        <AsyncAutocomplete
          fetchCondition
          fetchOnFocus
          labelField='name'
          onChange={onCategoryChange}
          service={getMockCategories}
          sx={styles.categoryInput}
          textFieldProps={{
            placeholder: t('findOffers.searchToolbar.category')
          }}
          value={categoryId}
          valueField='_id'
        />
        <AsyncAutocomplete
          disabled={!categoryId}
          fetchCondition={Boolean(categoryId)}
          fetchOnFocus={Boolean(categoryId)}
          key={categoryId || 'no-category'}
          labelField='name'
          onChange={onSubjectChange}
          service={getSubjectsByCategory}
          sx={styles.subjectInput}
          textFieldProps={{
            placeholder: t('findOffers.searchToolbar.subject')
          }}
          value={subjectId}
          valueField='_id'
        />
        <Box sx={styles.searchInputWrapper}>
          <SearchAutocomplete
            loading={false}
            options={mockTutorNames}
            search={search}
            setSearch={setSearch}
            textFieldProps={{
              label: t('findOffers.searchToolbar.label')
            }}
          />
        </Box>
      </AppToolbar>

      <Box sx={styles.sortContainer}>
        <AppSelect
          fields={sortOptions}
          selectTitle='findOffers.sortBy'
          setValue={setSortBy}
          sx={styles.sortSelect}
          value={sortBy}
        />
      </Box>
    </PageWrapper>
  )
}

export default FindOffers
