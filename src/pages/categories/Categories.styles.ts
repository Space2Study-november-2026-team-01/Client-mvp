export const styles = {
  section: {
    width: '100%',
    maxWidth: { xs: '100%', sm: '693px', md: '1128px' },
    boxSizing: 'border-box',
    mx: 'auto',
    px: 0,
    overflowX: 'clip',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  titleWithDescription: {
    wrapper: {
      maxWidth: { xs: '187px', sm: 'none' },
      mx: { xs: 'auto', sm: 0 },
      mb: 0,
      textAlign: 'center'
    },
    title: {
      typography: { xs: 'h5', sm: 'h4' },
      fontWeight: 500,
      lineHeight: { xs: '36px', sm: 1 },
      letterSpacing: { xs: 0, sm: '0.25%' },
      color: 'primary.900',
      mb: { xs: '7px', sm: '4px', md: '8px' }
    },
    description: {
      typography: { xs: 'body2', sm: 'body1' },
      color: 'primary.900'
    }
  },
  navigation: {
    display: 'flex',
    justifyContent: 'flex-end',
    px: { xs: 0, sm: '45px' },
    mb: { xs: '-16px', sm: 0 },
    '& > *': {
      m: 0
    },
    '& a': {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: { xs: '108px', sm: 'auto' },
      gap: { xs: 0, sm: '10px' },
      color: 'primary.500',
      fontSize: { xs: '12px', sm: '16px' },
      fontWeight: 500,
      lineHeight: { xs: '20px', sm: 1 },
      letterSpacing: { xs: '0.4px', sm: '0.5px' },
      m: 0,
      textDecoration: 'none',
      '& svg': {
        fontSize: { xs: '16px', sm: '20px' }
      }
    }
  },
  searchToolbar: {
    width: '100%',
    minWidth: 0,
    height: '68px',
    minHeight: '68px',
    boxSizing: 'border-box',
    borderRadius: '70px',
    backgroundColor: 'common.white',
    mb: 0,
    p: { xs: '18px 14px', sm: '10px 24px', md: '10px 45px' },
    boxShadow:
      '0px 3px 16px 2px rgba(144, 164, 174, 0.12), 0px 5px 6px -3px rgba(144, 164, 174, 0.20)',
    '& > *': {
      minWidth: 0,
      flex: 1
    },
    '& > .MuiBox-root': {
      width: '100%',
      minWidth: 0,
      boxSizing: 'border-box',
      height: { xs: '32px', sm: '48px' },
      maxHeight: { xs: '32px', sm: '48px' }
    },
    '& .MuiAutocomplete-root, & .MuiFormControl-root, & .MuiInputBase-root': {
      minWidth: 0,
      flex: 1,
      typography: { xs: 'body2', sm: 'body1' },
      gap: { xs: '6px', sm: '12px', md: '20px' }
    },
    '& .MuiFormControl-root': {
      bottom: 0,
      height: '100%',
      justifyContent: 'center'
    },
    '&& .MuiAutocomplete-root': {
      height: '100%',
      display: 'flex',
      alignItems: 'center'
    },
    '&& .MuiInputBase-root': {
      height: { xs: '32px', sm: '48px' },
      alignItems: 'center'
    },
    '& .MuiIconButton-root': {
      width: { xs: '32px', sm: '40px' },
      height: { xs: '32px', sm: '40px' },
      p: { xs: '6px', sm: '8px' },
      flex: '0 0 auto'
    },
    '&& .MuiInputBase-input.MuiAutocomplete-input': {
      typography: { xs: 'body2', sm: 'body1' },
      height: '100%',
      padding: 0,
      boxSizing: 'border-box',
      color: 'primary.900'
    },
    '& input': {
      minWidth: 0,
      width: 0,
      flex: 1,
      boxSizing: 'border-box',
      textOverflow: 'ellipsis'
    },
    '& input::placeholder': {
      color: 'primary.300',
      opacity: 1
    },
    '& .MuiInputAdornment-root .MuiSvgIcon-root': {
      fontSize: { xs: '20px', sm: '24px' },
      color: 'primary.700'
    },
    '& button[type="submit"], & .MuiButton-root': {
      flex: '0 0 auto',
      minWidth: { xs: '44px', sm: '64px' },
      width: { xs: '44px', sm: 'auto' },
      height: { xs: '32px', sm: '48px' },
      p: { xs: '7px 12px', sm: '7px 24px' },
      ml: { xs: '8px', sm: '25px' },
      borderRadius: '4px',
      backgroundColor: 'primary.500',
      color: 'common.white',
      fontSize: '16px',
      fontWeight: 500,
      lineHeight: 1,
      letterSpacing: '0.5px',
      textTransform: 'none',
      boxShadow: 'none',
      '& .MuiSvgIcon-root': {
        fontSize: { xs: '20px', sm: '24px' },
        color: 'common.white'
      }
    }
  },
  searchHint: {
    display: { xs: 'none', sm: 'block' },
    typography: 'body2',
    color: 'primary.900',
    textAlign: 'center'
  },
  searchHintEmphasis: {
    fontWeight: 500,
    textDecoration: 'underline'
  }
}
