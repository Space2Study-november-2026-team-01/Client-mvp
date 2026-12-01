import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
import BiotechIcon from '@mui/icons-material/Biotech'
import ComputerIcon from '@mui/icons-material/Computer'
import DesignServicesIcon from '@mui/icons-material/DesignServices'
import FunctionsIcon from '@mui/icons-material/Functions'
import LanguageIcon from '@mui/icons-material/Language'
import MusicNoteIcon from '@mui/icons-material/MusicNote'
import PaletteIcon from '@mui/icons-material/Palette'
import PublicIcon from '@mui/icons-material/Public'
import ScienceIcon from '@mui/icons-material/Science'
import ShowChartIcon from '@mui/icons-material/ShowChart'
import StarIcon from '@mui/icons-material/Star'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

import AppButton from '~/components/app-button/AppButton'
import AppCard from '~/components/app-card/AppCard'
import TitleWithDescription from '~/components/title-with-description/TitleWithDescription'
import useCategoriesNames from '~/hooks/use-categories-names'
import { authRoutes } from '~/router/constants/authRoutes'
import { styles } from '~/containers/popular-categories/PopularCategories.styles'

const categories = [
  {
    name: 'Languages',
    icon: <LanguageIcon />,
    color: '#78b45c',
    background: '#e5f1df'
  },
  {
    name: 'Mathematics',
    icon: <FunctionsIcon />,
    color: '#f2b900',
    background: '#fff4d2'
  },
  {
    name: 'Computer science',
    icon: <ComputerIcon />,
    color: '#60848a',
    background: '#e2eaeb'
  },
  {
    name: 'Music',
    icon: <MusicNoteIcon />,
    color: '#bd5d70',
    background: '#f3e0e4'
  },
  {
    name: 'Design',
    icon: <DesignServicesIcon />,
    color: '#00aaa9',
    background: '#d3f0ef'
  },
  {
    name: 'History',
    icon: <PublicIcon />,
    color: '#f23855',
    background: '#ffdde2'
  },
  {
    name: 'Biology',
    icon: <BiotechIcon />,
    color: '#60848a',
    background: '#e2eaeb'
  },
  {
    name: 'Painting',
    icon: <PaletteIcon />,
    color: '#78b45c',
    background: '#e5f1df'
  },
  {
    name: 'Finances',
    icon: <AccountBalanceIcon />,
    color: '#f2b900',
    background: '#fff4d2'
  },
  {
    name: 'Audit',
    icon: <ShowChartIcon />,
    color: '#f23855',
    background: '#ffdde2'
  },
  {
    name: 'Chemistry',
    icon: <ScienceIcon />,
    color: '#bd5d70',
    background: '#f3e0e4'
  },
  {
    name: 'Astronomy',
    icon: <StarIcon />,
    color: '#00aaa9',
    background: '#d3f0ef'
  }
]

interface PopularCategoriesProps {
  role: string
  translationKey: 'studentHomePage' | 'tutorHomePage'
}

const initialItemsCount = 6

const PopularCategories = ({
  role,
  translationKey
}: PopularCategoriesProps) => {
  const [visibleItemsCount, setVisibleItemsCount] = useState(initialItemsCount)
  const { t } = useTranslation()
  const { response: categoryNames } = useCategoriesNames()

  const categoryIdsByName = useMemo(
    () =>
      new Map(
        categoryNames.map((category) => [
          category.name.toLocaleLowerCase(),
          category._id
        ])
      ),
    [categoryNames]
  )

  const visibleCategories = categories.slice(0, visibleItemsCount)
  const isStudent = role === 'student'

  return (
    <Box sx={styles.container}>
      <TitleWithDescription
        description={t(`${translationKey}.popularCategories.description`)}
        style={styles.title}
        title={t(`${translationKey}.popularCategories.title`)}
      />
      <Box sx={styles.cardsContainer}>
        {visibleCategories.map(({ name, icon, color, background }) => {
          const categoryId = categoryIdsByName.get(name.toLocaleLowerCase())

          return (
            <AppCard
              key={name}
              link={
                categoryId
                  ? `${authRoutes.subjects.path}?categoryId=${categoryId}`
                  : `${authRoutes.subjects.path}?categoryName=${encodeURIComponent(name)}`
              }
              sx={styles.card}
            >
              <Box
                sx={{
                  ...styles.iconContainer,
                  color,
                  backgroundColor: background
                }}
              >
                {icon}
              </Box>
              <Box sx={styles.cardText}>
                <Typography sx={styles.cardTitle}>{name}</Typography>
                <Typography sx={styles.cardDescription}>
                  234{' '}
                  {isStudent
                    ? t('categoriesPage.students')
                    : t('categoriesPage.offers')}
                </Typography>
              </Box>
            </AppCard>
          )
        })}
      </Box>
      {visibleItemsCount < categories.length && (
        <AppButton
          onClick={() =>
            setVisibleItemsCount((count) =>
              Math.min(count + initialItemsCount, categories.length)
            )
          }
          sx={styles.viewMoreButton}
          variant='tonal'
        >
          {t(`${translationKey}.popularCategories.viewMore`)}
        </AppButton>
      )}
    </Box>
  )
}

export default PopularCategories
