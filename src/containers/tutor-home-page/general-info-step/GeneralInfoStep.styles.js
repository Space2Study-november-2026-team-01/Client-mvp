import { fadeAnimation } from '~/styles/app-theme/custom-animations'

export const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    minHeight: { xs: 'auto', sm: '485px' },
    padding: { xs: '24px 16px', sm: '0 24px' },
    boxSizing: 'border-box',
    ...fadeAnimation
  },

  selectorsContainer: {
    display: 'flex',
    gap: '16px',
    width: '100%',
    '& > *': {
      flex: 1
    },
    '@media (max-width: 767px)': {
      flexDirection: 'column'
    }
  },

  content: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
    gridTemplateAreas: `
    "image header"
    "image form"
  `,
    alignItems: 'center',
    gap: 4,
    width: '100%',
    maxWidth: '1400px',
    '@media (max-width: 767px)': {
      gridTemplateColumns: 'minmax(0, 1fr)',
      gridTemplateAreas: `
      "header"
      "image"
      "form"
    `,
      gap: 2
    }
  },

  mobileHeader: {
    gridArea: 'header',
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    '@media (min-width: 768px)': {
      display: 'none'
    }
  },

  imageContainer: {
    gridArea: 'image',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 0
  },

  image: {
    width: '100%',
    maxWidth: '500px',
    height: 'auto',
    objectFit: 'contain',
    '@media (max-width: 767px)': {
      maxWidth: '280px'
    }
  },

  formContainer: {
    gridArea: 'form',
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    width: '100%',
    maxWidth: '700px',
    minWidth: 0,
    boxSizing: 'border-box'
  },

  nameFieldsContainer: {
    display: 'flex',
    gap: '16px',
    width: '100%',
    '& > *': {
      flex: 1,
      minWidth: 0,
      width: '100%'
    },
    '@media (max-width: 767px)': {
      flexDirection: 'column'
    }
  }
}
