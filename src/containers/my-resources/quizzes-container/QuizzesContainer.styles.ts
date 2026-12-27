import palette from '~/styles/app-theme/app.pallete'
import { TypographyVariantEnum } from '~/types'
import { Theme } from '@mui/material'

export const styles = {
  container: {
    width: '100%'
  },
  filtersRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    minHeight: '48px',
    flexWrap: { xs: 'wrap', sm: 'nowrap' }
  },
  tabletFilters: (theme: Theme) => ({
    columnGap: { sm: '16px', md: '25px' },
    minWidth: { sm: 0, md: 'auto' },
    maxWidth: { sm: '100%', md: 'none' },
    '& > :last-child': {
      minWidth: { sm: 0, md: 'auto' }
    },
    [theme.breakpoints.down('sm')]: {
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: '8px',
      maxWidth: '100%',
      '& > :first-of-type': {
        flex: '0 0 auto',
        width: '230px',
        maxWidth: '100%',
        minHeight: '36px',
        px: '10px',
        '& .MuiInputBase-root': { fontSize: '14px', minWidth: 0 },
        '& .MuiSvgIcon-root': { fontSize: '20px' }
      },
      '& > :last-child': {
        minHeight: '36px',
        px: '10px',
        '& .MuiTypography-root': { fontSize: '14px' },
        '& .MuiSvgIcon-root': { fontSize: '20px' }
      }
    },
    [theme.breakpoints.between('sm', 'md')]: {
      alignItems: 'center',
      '& > :first-of-type': {
        minHeight: '36px',
        px: '10px',
        '& .MuiTypography-root': { fontSize: '14px' },
        '& .MuiSvgIcon-root': { fontSize: '20px' }
      },
      '& > :last-child': {
        width: '230px',
        maxWidth: '230px',
        minHeight: '36px',
        px: '10px',
        '& .MuiInputBase-root': { fontSize: '14px', minWidth: 0 },
        '& .MuiSvgIcon-root': { fontSize: '20px' }
      }
    }
  }),
  categorySelector: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    height: '36px',
    padding: '6px 12px',
    borderRadius: '100px',
    backgroundColor: '#ECEFF1',
    color: '#263238',
    '& .MuiSelect-select.MuiSelect-select': {
      display: 'flex',
      alignItems: 'center',
      padding: 0,
      paddingRight: '24px',
      typography: TypographyVariantEnum.Subtitle2,
      fontWeight: 500,
      color: '#263238'
    },
    '& .MuiSvgIcon-root': {
      width: '24px',
      height: '24px',
      color: '#263238'
    }
  },
  categorySelectorLabel: {
    typography: TypographyVariantEnum.Subtitle1,
    color: '#37474F',
    whiteSpace: 'nowrap'
  },
  searchInput: {
    width: { xs: '100%', sm: '285px' },
    '& .MuiOutlinedInput-root': {
      height: '48px',
      padding: '16px 12px',
      borderRadius: '4px',
      gap: '8px',
      typography: TypographyVariantEnum.Body1,
      letterSpacing: '0.5px',
      color: '#263238',
      '& fieldset': {
        borderColor: '#B0BEC5'
      },
      '&:hover fieldset': {
        borderColor: '#607D8B'
      },
      '& input': {
        padding: 0,
        '&::placeholder': {
          color: '#607D8B',
          opacity: 1
        }
      }
    },
    '& .MuiInputAdornment-root .MuiSvgIcon-root': {
      width: '24px',
      height: '24px',
      color: '#455A64'
    }
  },
  titleWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    minWidth: 0
  },
  titleIcon: {
    width: '24px',
    height: '24px',
    flexShrink: 0,
    color: '#263238'
  },
  title: {
    typography: TypographyVariantEnum.Subtitle2,
    color: '#263238',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },
  date: {
    color: '#78909C',
    typography: TypographyVariantEnum.Caption,
    letterSpacing: '0.4px'
  },
  categoryChip: {
    backgroundColor: 'inherit',
    border: `1.5px solid ${palette.basic?.turquoiseDark ?? '#3B8587'}`,
    borderRadius: '50px',
    '&.MuiChip-root.MuiChip-sizeMedium': {
      height: '20px',
      minHeight: '20px'
    },
    '& .MuiChip-label': {
      px: '8px',
      py: 0,
      lineHeight: '16px'
    }
  },
  categoryChipLabel: {
    typography: TypographyVariantEnum.Caption,
    fontWeight: 500,
    fontSize: '12px',
    lineHeight: '20px',
    letterSpacing: '0.4px',
    color: '#3B8587'
  },
  actionMenu: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '52px',
    height: '40px',
    px: '6px'
  },
  actionIconButton: {
    width: '40px',
    height: '40px',
    padding: '8px',
    borderRadius: '6px',
    color: '#37474F',
    '& .MuiSvgIcon-root': {
      width: '24px',
      height: '24px'
    }
  },
  tableRow: {
    height: '72px',
    backgroundColor: '#FCFCFC',
    '& .MuiTableCell-root': {
      borderBottom: 'none',
      paddingTop: '16px',
      paddingBottom: '16px',
      backgroundColor: '#FCFCFC'
    },
    '& .MuiTableCell-body:first-of-type': {
      paddingLeft: '24px',
      borderTopLeftRadius: '6px',
      borderBottomLeftRadius: '6px'
    },
    '& .MuiTableCell-body:last-of-type': {
      paddingRight: '24px',
      borderTopRightRadius: '6px',
      borderBottomRightRadius: '6px'
    }
  },
  tableHeaderRow: {
    height: { xs: '72px', sm: '56px', md: '72px' },
    backgroundColor: 'transparent',
    '& .MuiTableCell-root': {
      backgroundColor: '#CFD8DC',
      borderBottom: 'none',
      paddingTop: { xs: '16px', sm: '12px', md: '16px' },
      paddingBottom: { xs: '16px', sm: '12px', md: '16px' },
      fontFamily: 'Rubik, sans-serif',
      fontWeight: 500,
      fontSize: { xs: '14px', sm: '14px', md: '16px' },
      lineHeight: '24px',
      letterSpacing: '0.15px',
      color: '#455A64'
    },
    '& .MuiTableCell-head:first-of-type': {
      paddingLeft: { xs: '12px', sm: '24px', md: '80px' },
      borderTopLeftRadius: '8px',
      borderBottomLeftRadius: '8px'
    },
    '& .MuiTableCell-head:last-of-type': {
      paddingRight: { xs: '8px', sm: '24px' },
      borderTopRightRadius: '8px',
      borderBottomRightRadius: '8px'
    },
    '& .MuiTableSortLabel-root': {
      gap: { xs: '8px', sm: '16px' },
      color: '#455A64',
      '&:hover, &.Mui-active': {
        color: '#455A64',
        '& .MuiTableSortLabel-icon': {
          color: '#455A64',
          opacity: 1
        }
      },
      '& .MuiTableSortLabel-icon': {
        width: '16px',
        height: '16px',
        color: '#455A64'
      }
    }
  },
  table: {
    width: '100%',
    tableLayout: { xs: 'fixed', md: 'auto' },
    borderCollapse: 'separate',
    borderSpacing: 0,
    '& td,th': {
      '&:first-of-type': {
        width: { xs: 'auto', md: '100%' }
      },
      '&:nth-of-type(2)': {
        width: { sm: '152px', md: '224px' },
        minWidth: { sm: 0, md: '224px' }
      },
      '&:nth-of-type(3)': {
        width: { sm: '64px', md: '160px' },
        minWidth: { sm: 0, md: '160px' }
      },
      '&:last-of-type': {
        width: { xs: '80px', sm: '64px', md: '76px' },
        minWidth: { xs: 0, md: '76px' },
        paddingLeft: { xs: '8px', sm: '16px' },
        textAlign: 'left'
      }
    }
  }
}
