import { useState } from 'react'

import MyResourcesTable from '~/containers/my-resources/my-resources-table/MyResourcesTable'
import useSort from '~/hooks/table/use-sort'
import { ResourcesTabsEnum, SortEnum, TableColumn } from '~/types'

interface MockLesson {
  _id: string
  title: string
}

const initialLessons: MockLesson[] = [
  { _id: 'mock-lesson-1', title: 'Introduction to algebra' },
  { _id: 'mock-lesson-2', title: 'Introduction to geometry' }
]

const columns: TableColumn<MockLesson>[] = [
  {
    label: 'myResourcesPage.lessons.title',
    calculatedCellValue: (lesson) => lesson.title
  }
]

const MockLessons = () => {
  const [lessons, setLessons] = useState(initialLessons)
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
