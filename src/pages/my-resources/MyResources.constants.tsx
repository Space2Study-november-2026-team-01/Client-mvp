import { ReactElement } from 'react'

import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined'
import NoteAltOutlinedIcon from '@mui/icons-material/NoteAltOutlined'
import QuizOutlinedIcon from '@mui/icons-material/QuizOutlined'
import CategoryIcon from '@mui/icons-material/Category'
import { ButtonProps } from '@mui/material/Button'

import NewLessonButton from '~/containers/my-resources/new-lesson-button/NewLessonButton'
import MockLessons from '~/containers/my-resources/mock-lessons/MockLessons'
import QuestionsContainer from '~/containers/my-resources/questions-container/QuestionsContainer'
import CategoriesContainer from '~/containers/my-resources/categories-container/CategoriesContainer'
import { styles } from '~/pages/my-resources/MyResources.styles'

export interface MyResoursesTabsData {
  [key: string]: {
    title: string
    content: ReactElement
    icon: ReactElement
    tabProps?: Omit<ButtonProps, 'onClick'>
  }
}

const LessonsTab = () => (
  <>
    <NewLessonButton sx={styles.newLessonButton} />
    {import.meta.env.DEV &&
      import.meta.env.VITE_MOCK_LESSON_DELETION === 'true' && <MockLessons />}
  </>
)

export const tabsData: MyResoursesTabsData = {
  lessons: {
    title: 'myResourcesPage.tabs.lessons',
    content: <LessonsTab />,
    icon: <ArticleOutlinedIcon />
  },
  quizzes: {
    title: 'myResourcesPage.tabs.quizzes',
    content: <h4>Quizzes</h4>,
    icon: <NoteAltOutlinedIcon />
  },
  questions: {
    title: 'myResourcesPage.tabs.questions',
    content: <QuestionsContainer />,
    icon: <QuizOutlinedIcon />
  },
  categories: {
    title: 'myResourcesPage.tabs.categories',
    content: <CategoriesContainer />,
    icon: <CategoryIcon />
  }
}
