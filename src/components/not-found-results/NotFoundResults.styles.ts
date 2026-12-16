export const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    maxWidth: { xs: '100%', sm: '488px' },
    minWidth: 0,
    gap: { xs: '21px', sm: 0 },
    p: { xs: '32px 25px', sm: '32px 25px', md: 0 },
    mx: 'auto',
    my: '50px',
    backgroundColor: { xs: '#FFFFFF', sm: 'transparent' },
    borderRadius: { xs: '6px', sm: 0 },
    boxSizing: 'border-box',
    '@media (max-width: 348.98px)': {
      padding: '32px 8px'
    }
  },
  imgTitleDescription: {
    root: {
      display: { xs: 'flex', sm: 'block' },
      flexDirection: 'column',
      alignItems: 'center',
      gap: { xs: '21px', sm: 0 },
      width: '100%',
      minWidth: 0,
      textAlign: 'center'
    },
    img: {
      display: 'block',
      width: '88px',
      height: '88px',
      mx: 'auto'
    },
    titleWithDescription: {
      wrapper: {
        display: { xs: 'flex', sm: 'block' },
        flexDirection: 'column',
        gap: { xs: '21px', sm: 0 },
        width: '100%',
        textAlign: 'center'
      },
      title: {
        typography: 'h5',
        fontSize: { xs: '23px', sm: '24px' },
        lineHeight: '36px',
        color: '#29313D',
        m: { xs: 0, sm: '25px 0 10px' },
        width: '100%',
        textAlign: 'center',
        overflowWrap: 'break-word',
        wordBreak: 'break-word',
        whiteSpace: { xs: 'nowrap', sm: 'normal' },
        '@media (max-width: 319.98px)': {
          fontSize: '21px',
          lineHeight: '31px'
        }
      },
      description: {
        typography: 'body1',
        color: '#455A64',
        letterSpacing: '0.5px',
        overflowWrap: 'break-word',
        wordBreak: 'break-word'
      }
    }
  },
  button: {
    alignSelf: 'center',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 'fit-content',
    mt: { xs: 0, sm: '33px' },
    maxWidth: '100%',
    minHeight: '48px',
    px: '24px',
    py: '7px',
    borderRadius: '4px',
    backgroundColor: '#ECEFF1',
    color: '#263238',
    fontFamily: 'Rubik, sans-serif',
    fontWeight: 500,
    fontSize: '16px',
    lineHeight: 1.2,
    letterSpacing: '0.5px',
    textTransform: 'none',
    whiteSpace: 'nowrap',
    '&.MuiButton-root': {
      backgroundColor: '#ECEFF1',
      color: '#263238'
    },
    '&.MuiButton-root:hover': {
      backgroundColor: '#E1E7EA'
    }
  }
}
