import palette from '~/styles/app-theme/app.pallete'

export const styles = {
  disabledMenuItem: {
    '&.Mui-disabled': {
      color: 'basic.black',
      opacity: 1
    }
  },
  hoverableDisabledMenuItem: {
    '&.Mui-disabled': {
      pointerEvents: 'auto',
      cursor: 'pointer',
      '&:hover': {
        backgroundColor: 'primary.50'
      }
    }
  },
  row: (isSelected: boolean, isRowOnClick = false) => ({
    ...(isRowOnClick && { cursor: 'pointer' }),
    ...(isSelected && { background: palette.basic.grey }),
    '&:hover .addCategory': {
      visibility: 'visible'
    }
  })
}
