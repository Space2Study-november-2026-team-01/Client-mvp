import { useState } from 'react'
import { Link } from 'react-router-dom'
import MuiLink from '@mui/material/Link'

import MyResourcesTable from '~/containers/my-resources/my-resources-table/MyResourcesTable'
import { mockLessons } from '~/containers/my-resources/mock-lessons/mockLessonData'
import useSort from '~/hooks/table/use-sort'
import { authRoutes } from '~/router/constants/authRoutes'
import { ResourcesTabsEnum, SortEnum, TableColumn } from '~/types'
import { createUrlPath } from '~/utils/helper-functions'

interface MockLesson {
  _id: string
  title: string
}

const columns: TableColumn<MockLesson>[] = [
  {
    label: 'myResourcesPage.lessons.title',
    calculatedCellValue: (lesson) => (
      <MuiLink
        component={Link}
        to={createUrlPath(authRoutes.myResources.viewLesson.path, lesson._id)}
      >
        {lesson.title}
      </MuiLink>
    )
  }
]

const MockLessons = () => {
  const [lessons, setLessons] = useState(mockLessons)
  const sort = useSort({
    initialSort: { order: SortEnum.Asc, orderBy: 'title' }
  })

  const deleteLesson = (id?: string): Promise<void> => {
    if (!id || !lessons.some((lesson) => lesson._id === id)) {
      return Promise.reject(new Error('Mock lesson not found'))
    }
    setLessons((current) => current.filter((lesson) => lesson._id !== id))
    return Promise.resolve()
  }

  return (
    <MyResourcesTable<MockLesson>
      actions={{ onEdit: null }}
      columns={columns}
      data={{
        response: { items: lessons, count: lessons.length },
        getData: () => Promise.resolve()
      }}
      itemsPerPage={10}
      pagination={{ page: 1 }}
      resource={ResourcesTabsEnum.Lessons}
      services={{ deleteService: deleteLesson }}
      sort={sort}
    />
  )
}

export default MockLessons
