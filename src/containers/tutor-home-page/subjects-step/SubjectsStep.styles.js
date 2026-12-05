import { fadeAnimation } from '~/styles/app-theme/custom-animations'

export const styles = {
  container: {
    display: { xs: 'grid', lg: 'flex' },
    flexDirection: { xs: 'column', lg: 'row' },
    justifyContent: { xs: 'flex-start', lg: 'flex-start' },
    alignItems: { xs: 'center', lg: 'flex-start' },
    gap: { xs: '24px', sm: '32px', lg: '122px' },
    width: '100%',
    maxWidth: { lg: '949px' },
    mx: 'auto',
    boxSizing: 'border-box',
    ...fadeAnimation
  },
  imgContainer: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    maxWidth: { xs: '343px', lg: '395px' },
    width: '100%',
    height: { xs: 'auto', lg: '440px' },
    flex: { lg: '0 0 395px', xs: 'none' },
    mx: { xs: 'auto', lg: 0 }
  },
  img: {
    display: 'block',
    width: '100%',
    height: '100%',
    maxWidth: '395px',
    maxHeight: '440px',
    objectFit: 'contain',
    borderRadius: '16px'
  },
  rigthBox: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    width: { xs: '100%', lg: '432px' },
    maxWidth: '432px',
    minHeight: { lg: '506px' },
    flex: { lg: '0 0 432px', xs: 'none' },
    mx: { xs: 'auto', lg: 0 },
    pt: 0,
    pb: 0
  },
  contentBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    width: '100%'
  },
  description: {
    color: 'primary.900',
    fontSize: { xs: '14px', sm: '16px' },
    fontWeight: 400,
    lineHeight: { xs: '20px', sm: '24px' }
  },
  autocompleteTextField: {
    '& .MuiInputBase-input::placeholder': {
      color: 'primary.300',
      opacity: 1,
      fontFamily: 'inherit',
      fontSize: '14px',
      fontWeight: 400,
      lineHeight: '100%',
      letterSpacing: '0.0025em'
    }
  }
}
