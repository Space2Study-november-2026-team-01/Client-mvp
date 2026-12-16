import { fadeAnimation } from '~/styles/app-theme/custom-animations'

export const style = {
  root: {
    display: { xs: 'grid', lg: 'flex' },
    flexDirection: { xs: 'column', lg: 'row' },
    justifyContent: { xs: 'center', lg: 'space-between' },
    alignItems: { xs: 'start', lg: 'stretch' },
    gridTemplateColumns: {
      xs: 'minmax(0, min(343px, 100%))',
      sm: 'minmax(0, min(432px, max(0px, calc(100vh - 500px))))'
    },
    gridTemplateAreas: {
      xs: '"upload" "preview" "buttons"',
      sm: '"upload" "preview" "buttons"'
    },
    gap: { xs: '22px', sm: '16px', lg: '77px' },
    height: { sm: 'auto', lg: '100%' },
    paddingBottom: { sm: '0px', lg: '0px' },
    '@media (min-width:1024px) and (max-width:1199.98px)': {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'stretch',
      gap: '32px',
      height: '100%'
    },
    '@media (min-width:600px) and (max-width:1023.98px)': {
      gridTemplateColumns: 'minmax(0, 1fr)',
      gridTemplateRows: 'auto minmax(0, 1fr) auto',
      height: '100%',
      minHeight: 0,
      gap: '16px'
    },
    width: '100%',
    mx: 'auto',
    ...fadeAnimation
  },
  img: {
    width: { xs: '100%', lg: '100%' },
    height: '100%',
    objectFit: 'contain',
    borderRadius: '16px',
    position: 'relative',
    zIndex: 0
  },
  imgContainer: {
    display: 'flex',
    gridArea: { xs: 'preview', sm: 'preview' },
    justifySelf: { xs: 'start', sm: 'start' },
    alignItems: 'flex-start',
    justifyContent: 'center',
    maxWidth: '440px',
    width: '100%',
    flex: { lg: '0 0 440px', xs: 'none' },
    '@media (min-width:1024px) and (max-width:1199.98px)': {
      flex: '0 0 440px'
    },
    '@media (min-width:600px) and (max-width:1023.98px)': {
      height: '100%',
      minHeight: 0
    },
    pb: '0px'
  },
  uploadBox: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: '440px',
    width: '100%',
    aspectRatio: { xs: '343 / 276', sm: '1' },
    border: '1px dashed',
    borderColor: 'primary.200',
    borderRadius: '16px',
    mt: '0px',
    boxSizing: 'border-box',
    '@media (min-width:600px) and (max-width:1023.98px)': {
      height: '100%',
      aspectRatio: 'auto'
    }
  },
  uploadedPhoto: {
    border: 'none'
  },
  activeDrag: {
    border: '2px dashed',
    borderColor: 'primary.900'
  },
  rigthBox: {
    display: { xs: 'contents', lg: 'flex' },
    flexDirection: 'column',
    justifyContent: 'space-between',
    '& > :first-of-type': {
      gridArea: { xs: 'upload', sm: 'upload', lg: 'auto' }
    },
    '& > :last-child': {
      gridArea: { xs: 'buttons', sm: 'buttons', lg: 'auto' },
      mt: { xs: 0, sm: 0, lg: '10px' },
      justifySelf: { xs: 'stretch', sm: 'stretch' },
      width: { xs: '100%', sm: '100%' }
    },
    '@media (min-width:1024px) and (max-width:1199.98px)': {
      display: 'flex',
      '& > :first-of-type': {
        gridArea: 'auto'
      },
      '& > :last-child': {
        gridArea: 'auto',
        mt: '10px'
      },
      flex: '0 0 432px',
      m: 0
    },
    maxWidth: { sm: '432px', lg: '432px' },
    flex: { lg: '0 0 432px', xs: 'none' },
    width: '100%',
    height: '100%',
    m: { sm: '0 auto', lg: 0, xs: '0 auto' },
    pt: 0,
    pb: '0px'
  },
  description: {
    mb: '20px',
    color: 'primary.900',
    fontSize: { xs: '14px', sm: '16px' },
    fontWeight: 400,
    lineHeight: { xs: '20px', sm: '100%' },
    letterSpacing: { xs: '0.035px', sm: '0.15px' }
  },
  placeholder: {
    fontSize: '12px'
  },
  fileUploader: {
    filesList: {
      height: '45px',
      p: 0,
      border: '1px solid',
      borderColor: 'primary.200',
      borderRadius: '4px',
      boxSizing: 'border-box'
    },
    fileListItem: {
      height: '100%',
      minHeight: 0,
      boxSizing: 'border-box'
    },
    endAdornment: {
      width: '24px',
      height: '24px',
      flexShrink: 0,
      color: 'basic.orientalHerbs'
    },
    fileSize: {
      mt: { xs: '6px', sm: '10px' },
      width: 'max-content',
      maxWidth: '100%',
      mx: 0,
      color: 'primary.900',
      fontSize: '12px',
      fontWeight: 400,
      lineHeight: { xs: '14px', sm: '100%' },
      letterSpacing: '0.03px'
    },
    error: {
      mt: '6px',
      ml: 0,
      color: 'error.500',
      fontSize: '12px',
      fontWeight: 400,
      lineHeight: '14px'
    },
    button: {
      width: 'calc(100% - 43px)',
      flexShrink: 1,
      minWidth: 0,
      height: '45px',
      padding: '12px',
      gap: '8px',
      justifyContent: 'flex-start',
      textAlign: 'left',
      textTransform: 'none',
      whiteSpace: 'nowrap',
      fontSize: '16px',
      fontWeight: 400,
      lineHeight: '24px',
      '@media (max-width:335.98px)': {
        fontSize: '14px'
      },
      letterSpacing: { xs: '0.5px', sm: 'normal' },
      color: 'primary.700',
      backgroundColor: 'background.paper',
      border: '1px solid',
      borderColor: 'primary.200',
      borderRadius: '4px',
      boxSizing: 'border-box',
      boxShadow: 'none',
      '&:hover': {
        backgroundColor: 'background.paper',
        boxShadow: 'none'
      }
    },
    root: {
      display: 'flex',
      alignItems: 'center',
      gap: '19px',
      width: 'min(339px, 100%)',
      maxWidth: '100%',
      height: '45px',
      mx: 0,
      boxSizing: 'border-box'
    }
  }
}
