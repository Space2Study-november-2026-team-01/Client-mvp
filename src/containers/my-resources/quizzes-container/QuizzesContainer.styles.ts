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
    columnGap: { sm: '16px' },
    minWidth: { sm: 0 },
    maxWidth: { sm: '100%' },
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
    },
    [theme.breakpoints.up('md')]: {
      columnGap: '24px',
      minWidth: 0,
      maxWidth: '100%',
      alignItems: 'center',
      '& > :first-of-type': {
        height: '36px',
        minWidth: 0,
        maxWidth: 'none',
        '& > .MuiTypography-root:first-of-type': {
          color: 'primary.800',
          flexShrink: 0,
          whiteSpace: 'nowrap'
        },
        '& > .MuiTypography-root:nth-of-type(2)': {
          typography: TypographyVariantEnum.Subtitle2,
          color: 'primary.900',
          maxWidth: '208px',
          minWidth: 0
        },
        '& > .MuiIconButton-root': {
          marginLeft: '4px',
          flexShrink: 0
        }
      },
      '& > :last-child': {
        boxSizing: 'border-box',
        flex: '0 0 285px',
        width: '285px',
        height: '48px',
        px: '12px',
        borderColor: 'primary.200',
        borderRadius: '4px',
        '& .MuiInputBase-root': {
          gap: '8px',
          minWidth: 0,
          lineHeight: '24px'
        },
        '& .MuiInputBase-input': {
          height: '24px',
          padding: 0,
          '&::placeholder': {
            color: 'primary.500',
            opacity: 1
          }
        }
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
    backgroundColor: 'primary.50',
    color: 'primary.900',
    '& .MuiSelect-select.MuiSelect-select': {
      display: 'flex',
      alignItems: 'center',
      padding: 0,
      paddingRight: '24px',
      typography: TypographyVariantEnum.Subtitle2,
      fontWeight: 500,
      color: 'primary.900'
    },
    '& .MuiSvgIcon-root': {
      width: '24px',
      height: '24px',
      color: 'primary.900'
    }
  },
  categorySelectorLabel: {
    typography: TypographyVariantEnum.Subtitle1,
    color: 'primary.800',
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
      color: 'primary.900',
      '& fieldset': {
        borderColor: 'primary.200'
      },
      '&:hover fieldset': {
        borderColor: 'primary.500'
      },
      '& input': {
        padding: 0,
        '&::placeholder': {
          color: 'primary.500',
          opacity: 1
        }
      }
    },
    '& .MuiInputAdornment-root .MuiSvgIcon-root': {
      width: '24px',
      height: '24px',
      color: 'primary.700'
    }
  },
  titleWrapper: {
    minWidth: 0,
    paddingRight: { md: '12px' },
    '& > .MuiBox-root': {
      minWidth: 0,
      '& > .MuiBox-root:first-of-type': {
        flexShrink: 0
      },
      '& > .MuiBox-root:last-of-type': {
        minWidth: 0,
        '& > .MuiTypography-root:first-of-type': {
          color: 'primary.900',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap'
        }
      }
    }
  },
  titleIcon: {
    width: '24px',
    height: '24px',
    flexShrink: 0,
    color: 'primary.900'
  },
  date: {
    color: 'primary.400',
    typography: TypographyVariantEnum.Caption,
    letterSpacing: '0.4px'
  },
  categoryChip: {
    backgroundColor: 'inherit',
    border: `1.5px solid ${palette.basic.turquoiseDark}`,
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
    color: 'basic.turquoiseDark'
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
    color: 'primary.800',
    '& .MuiSvgIcon-root': {
      width: '24px',
      height: '24px'
    }
  },
  tableRow: {
    height: '72px',
    backgroundColor: 'basic.offWhite',
    '& .MuiTableCell-root': {
      borderBottom: 'none',
      paddingTop: '16px',
      paddingBottom: '16px',
      backgroundColor: 'basic.offWhite'
    },
    '&:hover .MuiTableCell-root': {
      backgroundColor: 'basic.grey'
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
      backgroundColor: 'primary.100',
      borderBottom: 'none',
      paddingTop: { xs: '16px', sm: '12px', md: '16px' },
      paddingBottom: { xs: '16px', sm: '12px', md: '16px' },
      fontFamily: 'Rubik, sans-serif',
      fontWeight: 500,
      fontSize: { xs: '14px', sm: '14px', md: '16px' },
      lineHeight: '24px',
      letterSpacing: '0.15px',
      color: 'primary.700'
    },
    '& .MuiTableCell-head:first-of-type': {
      paddingLeft: { xs: '12px', sm: '24px', md: '16px' },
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
      color: 'primary.700',
      '&.Mui-disabled': {
        opacity: 1,
        '& .MuiTableSortLabel-icon': {
          display: 'none'
        }
      },
      '&:hover, &.Mui-active': {
        color: 'primary.700',
        '& .MuiTableSortLabel-icon': {
          color: 'primary.700',
          opacity: 1
        }
      },
      '& .MuiTableSortLabel-icon': {
        width: '16px',
        height: '16px',
        color: 'primary.700',
        opacity: 1
      }
    }
  },
  table: {
    width: '100%',
    tableLayout: 'fixed',
    borderCollapse: 'separate',
    borderSpacing: 0,
    '& td,th': {
      '&:first-of-type': {
        width: { xs: 'auto', md: '22%' }
      },
      '&:nth-of-type(2)': {
        width: { sm: '152px', md: '21%' },
        minWidth: 0
      },
      '&:nth-of-type(3)': {
        width: { sm: '64px', md: '20%' },
        minWidth: 0
      },
      '&:nth-of-type(4)': {
        width: { md: '24%' },
        minWidth: 0
      },
      '&:last-of-type': {
        width: { xs: '80px', sm: '64px', md: '13%' },
        minWidth: 0,
        paddingLeft: { xs: '8px', sm: '16px' },
        textAlign: 'left'
      }
    }
  }
}
