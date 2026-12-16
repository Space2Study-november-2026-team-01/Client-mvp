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
  }
}
