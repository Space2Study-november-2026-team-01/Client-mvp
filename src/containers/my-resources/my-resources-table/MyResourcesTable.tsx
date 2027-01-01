import { useTranslation } from 'react-i18next'
import { AxiosResponse } from 'axios'
import { PaginationProps } from '@mui/material'

import { useSnackBarContext } from '~/context/snackbar-context'
import useConfirm from '~/hooks/use-confirm'
import AppPagination from '~/components/app-pagination/AppPagination'
import EnhancedTable, {
  EnhancedTableProps
} from '~/components/enhanced-table/EnhancedTable'

import { snackbarVariants } from '~/constants'
import {
  TableItem,
  ResourcesTableData,
  TableRowAction,
  ResourcesTabsEnum
} from '~/types'
import { getServiceErrorKey } from '~/utils/error-with-message'
// import { roundedBorderTable } from '~/containers/my-cooperations/cooperations-container/CooperationContainer.styles'

interface MyResourcesTableInterface<T> extends Omit<
  EnhancedTableProps<T, undefined>,
  'data'
> {
  resource: ResourcesTabsEnum
  itemsPerPage: number
  data: ResourcesTableData<T>
  actions: {
    onEdit: (id: string) => void
    onDuplicate?: (id: string) => void
  }
  services?: { deleteService: (id?: string) => Promise<AxiosResponse> }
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
  const deleteService = services?.deleteService

  const handleDelete = async (
    id: string,
    isConfirmed: boolean,
    deleteService: (id?: string) => Promise<AxiosResponse>
  ) => {
    if (!isConfirmed) return

    try {
      await deleteService(id)
    } catch (error) {
      setAlert({
        severity: snackbarVariants.error,
        message: getServiceErrorKey(error)
      })
      return
    }

    setAlert({
      severity: snackbarVariants.success,
      message: `myResourcesPage.${resource}.successDeletion`
    })
    await getData()
  }

  const onDelete = (
    id: string,
    deleteService: (id?: string) => Promise<AxiosResponse>
  ) => {
    openDialog({
      message: 'myResourcesPage.confirmDeletionMessage',
      sendConfirm: (isConfirmed: boolean) =>
        void handleDelete(id, isConfirmed, deleteService),
      title: `myResourcesPage.${resource}.confirmDeletionTitle`
    })
  }

  const rowActions: TableRowAction[] = [
    {
      label:
        resource === ResourcesTabsEnum.Categories
          ? t('common.rename')
          : t('common.edit'),
      func: onEdit
    },
    deleteService
      ? {
          label: t('common.delete'),
          func: (id: string) => onDelete(id, deleteService)
        }
      : {
          label: t('common.delete'),
          disabled: true,
          hoverWhenDisabled: resource === ResourcesTabsEnum.Quizzes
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
