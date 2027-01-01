import NoteAltOutlinedIcon from '@mui/icons-material/NoteAltOutlined'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import AppChip from '~/components/app-chip/AppChip'
import IconExtensionWithTitle from '~/components/icon-extension-with-title/IconExtensionWithTitle'

import {
  AdditionalPropsInterface,
  Quiz,
  RemoveColumnRules,
  SortEnum,
  TableColumn
} from '~/types'
import { getFormattedDate } from '~/utils/helper-functions'
import { styles } from '~/containers/my-resources/quizzes-container/QuizzesContainer.styles'

export const columns: TableColumn<Quiz>[] = [
  {
    label: 'myResourcesPage.quizzes.title',
    field: 'title',
    calculatedCellValue: (quiz: Quiz) => (
      <Box sx={styles.titleWrapper}>
        <IconExtensionWithTitle
          icon={<NoteAltOutlinedIcon sx={styles.titleIcon} />}
          title={quiz.title}
        />
      </Box>
    )
  },
  {
    label: 'myResourcesPage.quizzes.questions',
    calculatedCellValue: (quiz: Quiz, { t }: AdditionalPropsInterface) => (
      <Typography sx={styles.date}>
        {t('myResourcesPage.quizzes.questionCount', {
          count: quiz.items.length
        })}
      </Typography>
    )
  },
  {
    label: 'myResourcesPage.categories.category',
    field: 'category',
    calculatedCellValue: (quiz: Quiz, { t }: AdditionalPropsInterface) =>
      quiz.category ? (
        <AppChip labelSx={styles.categoryChipLabel} sx={styles.categoryChip}>
          {quiz.category.name}
        </AppChip>
      ) : (
        <Typography sx={styles.date}>
          {t('myResourcesPage.categories.noCategory')}
        </Typography>
      )
  },
  {
    label: 'myResourcesPage.quizzes.updated',
    field: 'updatedAt',
    calculatedCellValue: (quiz: Quiz) => (
      <Typography sx={styles.date}>
        {getFormattedDate({ date: quiz.updatedAt })}
      </Typography>
    )
  }
]

export const removeColumnRules: RemoveColumnRules<Quiz> = {
  tablet: [
    'myResourcesPage.quizzes.questions',
    'myResourcesPage.quizzes.updated'
  ],
  mobile: [
    'myResourcesPage.quizzes.questions',
    'myResourcesPage.categories.category',
    'myResourcesPage.quizzes.updated'
  ]
}

export const initialSort = { order: SortEnum.Desc, orderBy: 'updatedAt' }

export const itemsLoadLimit = {
  default: 10,
  tablet: 8,
  mobile: 6
}
