import { fadeAnimation } from '~/styles/app-theme/custom-animations'

export const styles = {
  container: {
    display: { xs: 'grid', sm: 'flex', md: 'flex', lg: 'flex' },
    flexDirection: { xs: 'column', sm: 'column', md: 'row', lg: 'row' },
    justifyContent: {
      xs: 'flex-start',
      sm: 'flex-start',
      md: 'flex-start',
      lg: 'flex-start'
    },
    alignItems: {
      xs: 'stretch',
      sm: 'center',
      md: 'flex-start',
      lg: 'flex-start'
    },
    gridTemplateColumns: { xs: 'minmax(0, 100%)', sm: 'none' },
    gridAutoRows: { xs: 'max-content', sm: 'auto' },
    gridTemplateAreas: {
      xs: '"description" "image" "fields" "subject" "buttons"',
      sm: 'none'
    },
    gap: { xs: '16px', sm: '32px', md: '48px', lg: '122px' },
    width: '100%',
    maxWidth: { xs: '343px', sm: '100%', md: '100%', lg: '949px' },
    pb: { xs: '116px', sm: 0 },
    mx: 'auto',
    boxSizing: 'border-box',
    '@media (min-width:1024px) and (max-width:1199.98px)': {
      gap: '32px',
      justifyContent: 'space-between'
    },
    '@media (min-width:600px) and (max-width:1023.98px)': {
      flexDirection: 'column',
      alignItems: 'stretch',
      gap: 0,
      maxWidth: '432px',
      height: '100%'
    },
    ...fadeAnimation
  },
  imgContainer: {
    display: 'flex',
    gridArea: { xs: 'image', sm: 'auto' },
    alignItems: {
      xs: 'center',
      sm: 'center',
      md: 'flex-start',
      lg: 'flex-start'
    },
    justifyContent: {
      xs: 'center',
      sm: 'center',
      md: 'flex-start',
      lg: 'flex-start'
    },
    maxWidth: { xs: '180px', sm: '395px', md: '395px', lg: '395px' },
    width: { xs: '180px', sm: '100%' },
    height: { xs: '200.51px', sm: 'auto', md: '440px', lg: '440px' },
    flex: { xs: 'none', sm: 'none', md: '0 0 395px', lg: '0 0 395px' },
    mx: { xs: 'auto', sm: 'auto', md: 0, lg: 0 },
    '@media (min-width:1024px) and (max-width:1199.98px)': {
      flex: '0 0 395px',
      mx: 0
    },
    '@media (min-width:600px) and (max-width:1023.98px)': {
      display: 'none'
    }
  },
  img: {
    display: 'block',
    width: '100%',
    height: { xs: '100%', sm: 'auto', md: '100%', lg: '100%' },
    maxWidth: { xs: '180px', sm: '395px', md: '395px', lg: '395px' },
    maxHeight: { xs: '200.51px', sm: '440px', md: '440px', lg: '440px' },
    objectFit: 'contain',
    borderRadius: '16px'
  },
  rigthBox: {
    display: { xs: 'contents', sm: 'flex', md: 'flex', lg: 'flex' },
    flexDirection: 'column',
    justifyContent: 'space-between',
    width: { xs: '100%', sm: '100%', md: '432px', lg: '432px' },
    maxWidth: { xs: '343px', sm: '432px', md: '432px', lg: '432px' },
    minHeight: { xs: 'auto', sm: 'auto', md: '506px', lg: '506px' },
    flex: { xs: 'none', sm: 'none', md: '0 0 432px', lg: '0 0 432px' },
    mx: { xs: 'auto', sm: 'auto', md: 0, lg: 0 },
    pt: 0,
    pb: 0,
    '& > :last-child': {
      gridArea: { xs: 'buttons', sm: 'auto' },
      position: { xs: 'fixed', sm: 'static' },
      left: { xs: 0, sm: 'auto' },
      right: { xs: 0, sm: 'auto' },
      bottom: { xs: 0, sm: 'auto' },
      zIndex: { xs: 10, sm: 'auto' },
      width: '100%',
      minHeight: { xs: '106px', sm: 'auto' },
      px: { xs: 'max(16px, calc((100vw - 343px) / 2))', sm: 0 },
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: { xs: '#FFFFFF', sm: 'transparent' },
      boxSizing: 'border-box'
    },
    '@media (min-width:1024px) and (max-width:1199.98px)': {
      flex: '0 0 432px',
      mx: 0
    },
    '@media (min-width:600px) and (max-width:1023.98px)': {
      width: '100%',
      maxWidth: '432px',
      minHeight: 0,
      flex: '1 1 auto',
      mx: 0
    }
  },
  contentBox: {
    display: { xs: 'contents', sm: 'flex', md: 'flex', lg: 'flex' },
    flexDirection: 'column',
    gap: { xs: '16px', sm: '20px', md: '20px', lg: '20px' },
    width: '100%'
  },
  categoryAutocomplete: {
    gridArea: { xs: 'fields', sm: 'auto' }
  },
  subjectAutocomplete: {
    gridArea: { xs: 'subject', sm: 'auto' }
  },
  description: {
    gridArea: { xs: 'description', sm: 'auto' },
    color: 'primary.900',
    fontSize: { xs: '14px', sm: '16px', md: '16px', lg: '16px' },
    fontWeight: 400,
    lineHeight: { xs: '20px', sm: '24px', md: '24px', lg: '24px' },
    letterSpacing: { xs: '0.0025em', sm: 'normal' },
    height: { xs: '60px', sm: 'auto' },
    m: 0,
    p: 0
  },
  autocompleteTextField: {
    '& .MuiInputBase-input': {
      fontFamily: 'inherit',
      fontSize: { xs: '14px', sm: '14px', md: '14px', lg: '14px' },
      fontWeight: 400,
      lineHeight: '100%',
      letterSpacing: '0.0025em'
    },
    '& .MuiInputBase-input::placeholder': {
      color: 'primary.300',
      opacity: 1,
      fontFamily: 'inherit',
      fontSize: { xs: '14px', sm: '14px', md: '14px', lg: '14px' },
      fontWeight: 400,
      lineHeight: '100%',
      letterSpacing: '0.0025em'
    }
  },
  subjectOption: {
    display: 'flex',
    alignItems: 'center',
    gap: { xs: '6px', sm: '8px' },
    width: '100%',
    minWidth: 0,
    boxSizing: 'border-box',
    whiteSpace: 'nowrap',
    fontSize: { xs: '12px', sm: '14px' },
    lineHeight: '20px',
    '& > span': {
      minWidth: 0,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    },
    '& > span:first-of-type': {
      flex: '0 1 auto'
    },
    '& > span:last-of-type': {
      flex: '0 1 auto'
    }
  },
  subjectOptionCategory: {
    color: 'primary.500'
  }
}
