import Typography from '@mui/material/Typography'
import AppChip from '~/components/app-chip/AppChip'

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
    label: 'myResourcesPage.quizzes.attachmentName',
    field: 'title',
    calculatedCellValue: (quiz: Quiz) => (
      <Typography sx={styles.title}>{quiz.title}</Typography>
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
    sortDirection: SortEnum.Asc,
    calculatedCellValue: (quiz: Quiz) => (
      <Typography sx={styles.date}>
        {getFormattedDate({ date: quiz.updatedAt })}
      </Typography>
    )
  }
]

export const removeColumnRules: RemoveColumnRules<Quiz> = {
  tablet: ['myResourcesPage.quizzes.updated'],
  mobile: [
    'myResourcesPage.categories.category',
    'myResourcesPage.quizzes.updated'
  ]
}

export const initialSort = { order: SortEnum.Desc, orderBy: 'title' }

export const itemsLoadLimit = {
  default: 10,
  tablet: 8,
  mobile: 6
}
