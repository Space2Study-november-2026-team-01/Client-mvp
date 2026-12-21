import { useTranslation } from 'react-i18next'
import { isAxiosError } from 'axios'
import { PaginationProps } from '@mui/material'

import { useSnackBarContext } from '~/context/snackbar-context'
import useConfirm from '~/hooks/use-confirm'
import AppPagination from '~/components/app-pagination/AppPagination'
import EnhancedTable, {
  EnhancedTableProps
} from '~/components/enhanced-table/EnhancedTable'

import { snackbarVariants } from '~/constants'
import {
  ErrorResponse,
  TableItem,
  ResourcesTableData,
  TableRowAction,
  ResourcesTabsEnum
} from '~/types'
// import { roundedBorderTable } from '~/containers/my-cooperations/cooperations-container/CooperationContainer.styles'

interface MyResourcesTableInterface<T> extends Omit<
  EnhancedTableProps<T, undefined>,
  'data'
> {
  resource: ResourcesTabsEnum
  itemsPerPage: number
  data: ResourcesTableData<T>
  actions: {
    // null displays a disabled Edit action.
    onEdit?: ((id: string) => void) | null
    onDuplicate?: (id: string) => void
  }
  services: { deleteService: (id?: string) => Promise<unknown> }
  pagination: PaginationProps
}

const MyResourcesTable = <T extends TableItem>({
  resource,
  itemsPerPage,
  data,
  actions,
  services,
  pagination,
  ...props
}: MyResourcesTableInterface<T>) => {
  const { t } = useTranslation()
  const { setAlert } = useSnackBarContext()
  const { openDialog } = useConfirm()

  const { page, onChange } = pagination
  const { response, getData } = data
  const { onEdit, onDuplicate } = actions

  const handleDelete = async (id: string, isConfirmed: boolean) => {
    if (!isConfirmed) return

    try {
      await services.deleteService(id)
    } catch (error: unknown) {
      const code = isAxiosError<ErrorResponse>(error)
        ? error.response?.data?.code
        : undefined
      setAlert({
        severity: snackbarVariants.error,
        message: `errors.${code || 'UNKNOWN_ERROR'}`
      })
      return
    }

    setAlert({
      severity: snackbarVariants.success,
      message: `myResourcesPage.${resource}.successDeletion`
    })
    try {
      await getData()
    } catch {
      setAlert({
        severity: snackbarVariants.error,
        message: 'errors.UNKNOWN_ERROR'
      })
    }
  }

  const onDelete = (id: string) => {
    openDialog({
      message: 'myResourcesPage.confirmDeletionMessage',
      sendConfirm: (isConfirmed: boolean) => void handleDelete(id, isConfirmed),
      title: `myResourcesPage.${resource}.confirmDeletionTitle`
    })
  }

  const rowActions: TableRowAction[] = [
    onEdit !== undefined && {
      label:
        resource === ResourcesTabsEnum.Categories
          ? t('common.rename')
          : t('common.edit'),
      func: onEdit ?? undefined
    },
    {
      label: t('common.delete'),
      func: onDelete
    },
    onDuplicate && {
      label: t('common.duplicate'),
      func: onDuplicate
    }
  ].filter(Boolean) as TableRowAction[]

  return (
    <>
      <EnhancedTable<T>
        data={{ items: response.items }}
        emptyTableKey={`myResourcesPage.${resource}.emptyItems`}
        rowActions={rowActions}
        // sx={roundedBorderTable}
        {...props}
      />
      <AppPagination
        onChange={onChange}
        page={page}
        pageCount={Math.ceil(response.count / itemsPerPage)}
      />
    </>
  )
}

export default MyResourcesTable
