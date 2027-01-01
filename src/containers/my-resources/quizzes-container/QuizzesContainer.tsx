import {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useRef,
  useState
} from 'react'
import Box from '@mui/material/Box'

import AddResourceWithInput from '~/containers/my-resources/add-resource-with-input/AddResourceWithInput'
import MyResourcesTable from '~/containers/my-resources/my-resources-table/MyResourcesTable'
import Loader from '~/components/loader/Loader'
import { useSnackBarContext } from '~/context/snackbar-context'
import useBreakpoints from '~/hooks/use-breakpoints'
import usePagination from '~/hooks/table/use-pagination'
import useSort from '~/hooks/table/use-sort'

import { snackbarVariants } from '~/constants'
import {
  columns,
  initialSort,
  itemsLoadLimit,
  removeColumnRules
} from '~/containers/my-resources/quizzes-container/QuizzesContainer.constants'
import { styles } from '~/containers/my-resources/quizzes-container/QuizzesContainer.styles'
import {
  createMockQuizzesService,
  QuizzesService
} from '~/containers/my-resources/quizzes-container/quizzes.mock'
import { ItemsWithCount, Quiz, ResourcesTabsEnum } from '~/types'
import { getServiceErrorKey } from '~/utils/error-with-message'
import { ajustColumns, getScreenBasedLimit } from '~/utils/helper-functions'

interface QuizzesContainerProps {
  service?: QuizzesService
}

const QuizzesContainer = ({ service }: QuizzesContainerProps) => {
  const { setAlert } = useSnackBarContext()
  const sortOptions = useSort({ initialSort })
  const searchTitle = useRef<string>('')
  const requestId = useRef(0)
  const [mockService] = useState(createMockQuizzesService)
  const quizService = service ?? mockService
  const [response, setResponse] = useState<ItemsWithCount<Quiz>>({
    count: 0,
    items: []
  })
  const [loading, setLoading] = useState(true)
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const breakpoints = useBreakpoints()
  const { page, setPage, handleChangePage } = usePagination()

  const { sort } = sortOptions
  const itemsPerPage = getScreenBasedLimit(breakpoints, itemsLoadLimit)
  const columnsToShow = ajustColumns<Quiz>(
    breakpoints,
    columns,
    removeColumnRules
  )

  const fetchData = useCallback(async () => {
    const currentRequest = ++requestId.current
    setLoading(true)
    try {
      const { data } = await quizService.getQuizzes({
        limit: itemsPerPage,
        skip: (page - 1) * itemsPerPage,
        sort,
        title: searchTitle.current,
        categories: selectedCategories
      })
      if (currentRequest === requestId.current) setResponse(data)
    } catch (error) {
      if (currentRequest === requestId.current) {
        setAlert({
          severity: snackbarVariants.error,
          message: getServiceErrorKey(error)
        })
      }
    } finally {
      if (currentRequest === requestId.current) setLoading(false)
    }
  }, [quizService, itemsPerPage, page, sort, selectedCategories, setAlert])

  useEffect(() => {
    void fetchData()
    return () => {
      requestId.current += 1
    }
  }, [fetchData])

  const searchQuizzes = useCallback(() => {
    if (page !== 1) {
      setPage(1)
      return Promise.resolve()
    }
    return fetchData()
  }, [fetchData, page, setPage])

  const setCategoryFilter: Dispatch<SetStateAction<string[]>> = (value) => {
    setSelectedCategories(value)
    setPage(1)
  }

  const editQuiz = () =>
    setAlert({
      severity: snackbarVariants.info,
      message: 'myResourcesPage.quizzes.mockEditUnavailable'
    })

  const props = {
    columns: columnsToShow,
    actionHeaderLabel: 'myResourcesPage.quizzes.action',
    data: { response, getData: fetchData },
    sx: [
      styles.table,
      {
        '& .MuiTableHead-root': { backgroundColor: 'transparent' },
        '& .MuiTableHead-root > .MuiTableRow-root': styles.tableHeaderRow,
        '& .MuiTableBody-root > .MuiTableRow-hover': styles.tableRow
      }
    ],
    itemsPerPage,
    actions: { onEdit: editQuiz },
    resource: ResourcesTabsEnum.Quizzes,
    sort: sortOptions,
    pagination: { page, onChange: handleChangePage }
  }

  return (
    <Box sx={styles.container}>
      <AddResourceWithInput
        categoryService={quizService.getResourcesCategoriesNames}
        fetchData={searchQuizzes}
        filterSx={styles.tabletFilters}
        searchFirst={breakpoints.isMobile}
        searchPlaceholder='myResourcesPage.quizzes.searchPlaceholder'
        searchRef={searchTitle}
        selectedItems={selectedCategories}
        setItems={setCategoryFilter}
        showAddButton={false}
      />
      {loading ? (
        <Loader pageLoad size={50} />
      ) : (
        <MyResourcesTable<Quiz> {...props} />
      )}
    </Box>
  )
}

export default QuizzesContainer
