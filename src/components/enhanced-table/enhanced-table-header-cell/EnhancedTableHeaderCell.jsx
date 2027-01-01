import { useTranslation } from 'react-i18next'

import TableCell from '@mui/material/TableCell'
import TableSortLabel from '@mui/material/TableSortLabel'

import { styles } from '~/components/enhanced-table/enhanced-table-header-cell/EnhancedTableHeaderCell.styles'

const EnhancedTableHeaderCell = ({ column, sort }) => {
  const { t } = useTranslation()
  const { sort: sortParams, onRequestSort } = sort
  const isActive = sortParams.orderBy === column.field
  const direction = isActive
    ? sortParams.order
    : (column.sortDirection ?? 'asc')
  const sortLabelStyles = column.sortDirection
    ? {
        ...styles.sortLabel,
        '& .MuiTableSortLabel-icon': { opacity: 1 }
      }
    : styles.sortLabel

  const createSortHandler = () => {
    onRequestSort(column.field)
  }

  return (
    <TableCell sx={styles.root}>
      <TableSortLabel
        active={isActive}
        data-testid='tableSortLabel'
        direction={direction}
        disabled={!column.field}
        onClick={column.field ? createSortHandler : undefined}
        sx={sortLabelStyles}
      >
        {t(column.label)}
      </TableSortLabel>
    </TableCell>
  )
}

export default EnhancedTableHeaderCell
