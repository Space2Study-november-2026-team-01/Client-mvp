import {
  commonHoverShadow,
  commonShadow
} from '~/styles/app-theme/custom-shadows'

export const styles = {
  container: {
    mt: '48px',
    mb: '64px'
  },
  title: {
    wrapper: {
      mb: '32px',
      textAlign: 'center'
    },
    title: {
      typography: { xs: 'h5', sm: 'h4' },
      color: 'primary.900'
    },
    description: {
      typography: { xs: 'body2', sm: 'body1' },
      color: 'primary.900'
    }
  },
  cardsContainer: {
    display: 'grid',
    gridTemplateColumns: {
      xs: 'minmax(0, 1fr)',
      sm: 'repeat(2, minmax(0, 1fr))',
      lg: 'repeat(3, minmax(0, 1fr))'
    },
    gap: '24px'
  },
  card: {
    minWidth: 0,
    alignItems: 'center',
    padding: { xs: '20px', sm: '25px 32px' },
    transition: 'box-shadow 200ms ease-in-out',
    '&:hover': {
      cursor: 'pointer',
      boxShadow: commonHoverShadow
    }
  },
  iconContainer: {
    width: '48px',
    height: '48px',
    flex: '0 0 48px',
    mr: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '6px',
    '& svg': {
      fontSize: '28px'
    }
  },
  cardText: {
    minWidth: 0
  },
  cardTitle: {
    overflow: 'hidden',
    color: 'primary.900',
    typography: { xs: 'h6' },
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },
  cardDescription: {
    color: 'primary.500',
    typography: { xs: 'body2' }
  },
  viewMoreButton: {
    display: 'block',
    minWidth: '180px',
    mx: 'auto',
    mt: '32px',
    boxShadow: commonShadow,
    transition: 'box-shadow 200ms ease-in-out',
    '&:hover': {
      boxShadow: commonHoverShadow
    }
  }
}
