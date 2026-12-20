const dropdownInput = {
  width: { xs: '100%', sm: 'calc(50% - 10px)', md: '220px' },
  minWidth: 0,
  flex: { xs: 'none', sm: '1 1 0', md: '0 0 220px' },
  flexShrink: { xs: 0, sm: 1, md: 0 },
  '& .MuiOutlinedInput-root': {
    height: '48px',
    backgroundColor: '#FFFFFF',
    borderRadius: '4px',
    padding: '12px 10px',
    '& fieldset': {
      borderColor: '#B0BEC5'
    },
    '&:hover fieldset': {
      borderColor: '#607D8B'
    }
  },
  '& .MuiOutlinedInput-input': {
    padding: 0,
    fontFamily: 'Rubik, sans-serif',
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '24px',
    letterSpacing: '0.5px',
    color: '#607D8B',
    '&::placeholder': {
      color: '#607D8B',
      opacity: 1
    }
  },
  '& .MuiAutocomplete-endAdornment': {
    right: '10px',
    '& .MuiSvgIcon-root': {
      fontSize: '24px',
      color: '#607D8B'
    }
  }
}

export const styles = {
  navigation: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: { xs: 'space-between', sm: 'flex-start' },
    px: { xs: 0, sm: '16px', md: 0 },
    mb: { xs: '16px', sm: '20px' },
    '& a, & .MuiLink-root, & .MuiTypography-root': {
      color: '#607D8B',
      display: 'inline-flex',
      alignItems: 'center',
      gap: { xs: '4px', sm: '10px' },
      fontFamily: 'Rubik, sans-serif',
      fontWeight: 500,
      fontSize: { xs: '12px', sm: '16px' },
      lineHeight: { xs: '20px', sm: 1 },
      letterSpacing: { xs: '0.4px', sm: '0.5px' },
      textDecoration: 'none',
      whiteSpace: 'nowrap'
    },
    '& .MuiSvgIcon-root': {
      fontSize: { xs: '16px', sm: '20px' },
      color: '#607D8B'
    }
  },
  showAllOffersMobile: {
    display: { xs: 'inline-flex', sm: 'none' },
    alignItems: 'center',
    '& a, & .MuiLink-root, & .MuiTypography-root': {
      gap: '4px',
      fontFamily: 'Rubik, sans-serif',
      fontWeight: 500,
      fontSize: '12px',
      lineHeight: '20px',
      letterSpacing: '0.4px',
      color: '#607D8B',
      textDecoration: 'none',
      whiteSpace: 'nowrap'
    },
    '& .MuiSvgIcon-root': {
      fontSize: '15px',
      color: '#607D8B'
    }
  },
  searchToolbar: {
    display: 'flex',
    flexDirection: { xs: 'column', sm: 'row' },
    justifyContent: 'space-between',
    alignItems: { xs: 'stretch', sm: 'center' },
    rowGap: { xs: '12px', sm: '20px', md: 0 },
    columnGap: { sm: '24px', md: '37px' },
    backgroundColor: { xs: 'transparent', sm: '#FFFFFF' },
    borderRadius: { xs: 0, sm: '70px' },
    boxShadow: { xs: 'none', sm: '0px 3px 16px 2px rgba(144, 164, 174, 0.12)' },
    px: { xs: 0, sm: '45px' },
    py: { xs: 0, sm: '30px' },
    mb: { xs: '20px', sm: '32px' }
  },
  sortContainer: {
    display: { xs: 'none', sm: 'flex' },
    alignItems: 'center',
    justifyContent: 'flex-start',
    height: '48px'
  },
  sortSelect: {
    display: { xs: 'none', sm: 'flex' },
    flexDirection: 'row',
    alignItems: 'center',
    gap: '8px',
    flex: 'none',
    width: 'fit-content',
    '& > div, & .MuiFormControl-root': {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: '8px',
      flex: 'none',
      width: 'auto',
      m: 0
    },
    '& .MuiTypography-root, & .MuiInputLabel-root, & .MuiFormLabel-root': {
      position: 'static',
      transform: 'none',
      margin: 0,
      fontFamily: 'Rubik, sans-serif',
      fontWeight: 400,
      fontSize: '16px',
      lineHeight: '24px',
      letterSpacing: '0.5px',
      color: '#607D8B',
      whiteSpace: 'nowrap'
    },
    '& .MuiOutlinedInput-root': {
      height: '48px',
      backgroundColor: '#FFFFFF',
      borderRadius: '4px',
      '& fieldset': {
        borderColor: '#B0BEC5'
      },
      '&:hover fieldset': {
        borderColor: '#607D8B'
      },
      '&.Mui-focused fieldset': {
        borderColor: '#607D8B'
      },
      '& legend': {
        display: 'none'
      }
    },
    '& .MuiSelect-select': {
      display: 'flex',
      alignItems: 'center',
      padding: '12px 36px 12px 12px !important',
      minHeight: 'unset !important',
      fontFamily: 'Rubik, sans-serif',
      fontWeight: 400,
      fontSize: '16px',
      lineHeight: '24px',
      letterSpacing: '0.5px',
      color: '#263238'
    },
    '& .MuiSelect-icon': {
      right: '10px',
      width: '24px',
      height: '24px',
      color: '#607D8B'
    }
  },
  dropdownsGroup: {
    display: 'flex',
    flexDirection: { xs: 'column', sm: 'row' },
    width: { xs: '100%', md: 'auto' },
    gap: { xs: '12px', sm: '20px' },
    flexShrink: 0
  },
  categoryInput: dropdownInput,
  subjectInput: dropdownInput,
  searchRow: {
    display: { xs: 'none', sm: 'flex' },
    flexDirection: 'row',
    alignItems: 'center',
    gap: { sm: '20px', md: '37px' },
    flex: { sm: 'none', md: 1 },
    width: '100%'
  },
  searchInputWrapper: {
    flex: 1,
    width: '100%',
    minWidth: 0,
    display: { xs: 'none', sm: 'none', md: 'flex' },
    alignItems: 'center',
    gap: '10px',
    '& .MuiAutocomplete-root .MuiInputBase-root': {
      display: 'flex',
      alignItems: 'center',
      padding: 0
    },
    '& .MuiAutocomplete-root > .MuiFormControl-root': {
      bottom: '10px'
    },
    '& .MuiAutocomplete-root input.MuiInputBase-input': {
      paddingTop: 0,
      paddingBottom: 0,
      height: '24px',
      lineHeight: '24px',
      boxSizing: 'border-box',
      fontFamily: 'Rubik, sans-serif',
      fontWeight: 400,
      fontSize: '16px',
      letterSpacing: '0.5px',
      color: '#90A4AE',
      '&::placeholder': {
        color: '#90A4AE',
        opacity: 1
      }
    },
    '& .MuiSvgIcon-root': {
      width: '24px',
      height: '24px',
      display: 'block',
      flexShrink: 0,
      color: '#455A64'
    }
  },
  searchButton: {
    width: { xs: '100%', sm: '105px' },
    minWidth: { sm: '105px' },
    height: '48px',
    px: '24px',
    py: '7px',
    borderRadius: '4px',
    backgroundColor: '#607D8B',
    color: '#FFFFFF',
    fontFamily: 'Rubik, sans-serif',
    fontWeight: 500,
    fontSize: '16px',
    lineHeight: 1,
    letterSpacing: '0.5px',
    textTransform: 'none',
    boxShadow: 'none',
    flexShrink: 0,
    '&:hover': {
      backgroundColor: '#546E7A',
      boxShadow: 'none'
    },
    '&:active': {
      backgroundColor: '#455A64'
    }
  },
  titleWithDescription: {
    wrapper: {
      mt: { xs: '24px', sm: '30px' },
      mb: { xs: '16px', sm: '30px' },
      mx: 'auto',
      maxWidth: { xs: '187px', sm: '597px' },
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: { xs: '7px', sm: '8px' },
      textAlign: 'center'
    },
    title: {
      typography: { sm: 'h4', xs: 'h5' },
      color: '#263238',
      fontFamily: 'Rubik, sans-serif',
      fontWeight: 500,
      fontSize: { xs: '24px', sm: '32px' },
      lineHeight: { xs: '36px', sm: '38px' },
      letterSpacing: { xs: 0, sm: '0.25%' }
    },
    description: {
      typography: { sm: 'body1', xs: 'body2' },
      color: '#263238',
      fontFamily: 'Rubik, sans-serif',
      fontWeight: 400,
      fontSize: { xs: '14px', sm: '16px' },
      lineHeight: { xs: '20px', sm: '24px' },
      letterSpacing: { xs: '0.25%', sm: '0.5px' }
    }
  }
}
