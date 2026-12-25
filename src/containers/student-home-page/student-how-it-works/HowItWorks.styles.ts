export const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column',
    bgcolor: '#FCFFFB',
    borderRadius: '16px',
    px: { xs: 2, sm: 4, md: 6 },
    py: { xs: 5, md: '56px' }
  },
  titleWithDescription: {
    wrapper: {
      textAlign: 'center',
      mb: '40px',
      maxWidth: '736px',
      mx: 'auto'
    },
    title: {
      typography: { xs: 'h4' },
      color: '#263238',
      fontWeight: 500,
      lineHeight: 1,
      letterSpacing: '0.0025em',
      mb: '8px'
    },
    description: {
      typography: { xs: 'subtitle1' },
      color: '#263238',
      fontWeight: 400,
      lineHeight: '24px',
      letterSpacing: '0.5px'
    }
  },
  cards: {
    display: 'grid',
    gridTemplateColumns: {
      xs: 'minmax(0, 1fr)',
      sm: 'repeat(2, minmax(0, 1fr))',
      md: 'repeat(4, minmax(0, 1fr))'
    },
    columnGap: { xs: '32px', md: '40px' },
    rowGap: { xs: '32px', md: '24px' },
    width: '100%',
    maxWidth: '1036px',
    mx: 'auto'
  },
  card: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column',
    textAlign: 'center',
    maxWidth: { md: '229px' },
    justifySelf: 'center'
  },
  image: {
    width: '64px',
    height: '64px',
    mb: '24px'
  },
  cardTitle: {
    typography: 'h6',
    color: '#263238',
    fontWeight: 500,
    fontSize: '20px',
    lineHeight: '28px',
    letterSpacing: '0.15px',
    maxWidth: '229px',
    mb: '16px'
  },
  cardDescription: {
    typography: 'body2',
    color: '#263238',
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: '20px',
    letterSpacing: '0.0025em',
    maxWidth: '229px'
  },
  button: {
    mt: { xs: '40px', md: '64px' },
    width: '167px',
    minWidth: '167px',
    height: '56px',
    px: '32px',
    py: '16px',
    borderRadius: '4px',
    bgcolor: '#263238',
    color: '#FFFFFF',
    fontFamily: 'Rubik, sans-serif',
    fontWeight: 500,
    fontSize: '16px',
    lineHeight: '24px',
    letterSpacing: '0.5px',
    textTransform: 'none',
    boxShadow:
      '0px 3px 16px 2px rgba(144, 164, 174, 0.12), 0px 9px 12px 1px rgba(144, 164, 174, 0.14)',
    '&:hover': {
      bgcolor: 'primary.700',
      boxShadow:
        '0px 3px 16px 2px rgba(144, 164, 174, 0.12), 0px 9px 12px 1px rgba(144, 164, 174, 0.14)'
    }
  }
}
