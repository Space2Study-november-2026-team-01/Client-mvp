export const styles = {
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 2,
    mb: 3
  },
  viewSwitcher: {
    gap: 1,
    '& .MuiToggleButtonGroup-grouped': {
      width: 48,
      height: 48,
      border: '1px solid',
      borderColor: 'primary.200',
      borderRadius: '6px',
      color: 'primary.900',
      m: 0,
      '&.Mui-selected': {
        borderColor: 'primary.900',
        backgroundColor: 'transparent'
      },
      '&.Mui-selected:hover': {
        backgroundColor: 'action.hover'
      }
    }
  },
  list: {
    display: 'grid',
    gap: 2,
    gridTemplateColumns: 'minmax(0, 1fr)'
  },
  grid: {
    gridTemplateColumns: {
      xs: 'repeat(2, minmax(0, 1fr))',
      lg: 'repeat(3, minmax(0, 1fr))'
    }
  },
  card: {
    flexDirection: 'column',
    gap: 1,
    p: { xs: 2, sm: '20px 30px' },
    overflowWrap: 'anywhere'
  }
}
