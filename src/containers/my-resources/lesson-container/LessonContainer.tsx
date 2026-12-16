import { useCallback, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'

import AddResourceWithInput from '~/containers/my-resources/add-resource-with-input/AddResourceWithInput'
import MyResourcesTable from '~/containers/my-resources/my-resources-table/MyResourcesTable'
import Loader from '~/components/loader/Loader'
import useBreakpoints from '~/hooks/use-breakpoints'
import usePagination from '~/hooks/table/use-pagination'
import useSort from '~/hooks/table/use-sort'
import useAxios from '~/hooks/use-axios'
import { useSnackBarContext } from '~/context/snackbar-context'
import { ResourceService } from '~/services/resource-service'
import { authRoutes } from '~/router/constants/authRoutes'

import { defaultResponses, snackbarVariants } from '~/constants'
import {
  columns,
  removeColumnRules
} from '~/containers/add-resources/AddLessons.constants'
import {
  ErrorResponse,
  GetResourcesParams,
  ItemsWithCount,
  Lesson,
  ResourcesTabsEnum,
  SortEnum
} from '~/types'
import {
  ajustColumns,
  createUrlPath,
  getScreenBasedLimit
} from '~/utils/helper-functions'

const initialSort = { order: SortEnum.Desc, orderBy: 'updatedAt' }
const itemsLoadLimit = { default: 10, tablet: 8, mobile: 6 }

const LessonContainer = () => {
  const navigate = useNavigate()
  const { setAlert } = useSnackBarContext()
  const searchTitle = useRef('')
  const [title, setTitle] = useState('')
  const breakpoints = useBreakpoints()
  const { page, setPage, handleChangePage } = usePagination()
  const sortOptions = useSort({ initialSort })
  const { sort } = sortOptions
  const itemsPerPage = getScreenBasedLimit(breakpoints, itemsLoadLimit)

  const getLessons = useCallback(
    () =>
      ResourceService.getLessons({
        title,
        limit: itemsPerPage,
        skip: (page - 1) * itemsPerPage,
        sort
      }),
    [itemsPerPage, page, sort, title]
  )

  const onResponse = useCallback(
    ({ count }: ItemsWithCount<Lesson>) => {
      const lastPage = Math.max(1, Math.ceil(count / itemsPerPage))
      if (page > lastPage) setPage(lastPage)
    },
    [itemsPerPage, page, setPage]
  )

  const onResponseError = useCallback(
    (error: ErrorResponse) => {
      setAlert({
        severity: snackbarVariants.error,
        message: `errors.${error?.code || 'UNKNOWN_ERROR'}`
      })
    },
    [setAlert]
  )

  const { response, loading, fetchData } = useAxios<
    ItemsWithCount<Lesson>,
    GetResourcesParams
  >({
    service: getLessons,
    defaultResponse: defaultResponses.itemsWithCount,
    onResponse,
    onResponseError
  })

  const searchLessons = () => {
    setTitle(searchTitle.current)
    setPage(1)
  }

  const editLesson = (id: string) => {
    navigate(createUrlPath(authRoutes.myResources.editLesson.path, id))
  }

  return (
    <Box>
      <AddResourceWithInput
        btnText='button.newLesson'
        fetchData={searchLessons}
        link={authRoutes.myResources.newLesson.path}
        searchRef={searchTitle}
      />
      {loading ? (
        <Loader pageLoad size={50} />
      ) : (
        <MyResourcesTable<Lesson>
          actions={{ onEdit: editLesson }}
          columns={ajustColumns(breakpoints, columns, removeColumnRules)}
          data={{ response, getData: fetchData }}
          itemsPerPage={itemsPerPage}
          pagination={{ page, onChange: handleChangePage }}
          resource={ResourcesTabsEnum.Lessons}
          services={{ deleteService: ResourceService.deleteLesson }}
          sort={sortOptions}
        />
      )}
    </Box>
  )
}

export default LessonContainer
