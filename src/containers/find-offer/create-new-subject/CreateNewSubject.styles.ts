const placeholderRule = {
  '& input::placeholder, & textarea::placeholder': {
    color: '#90A4AE',
    opacity: 1,
    fontFamily: 'Rubik, sans-serif',
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: '20px',
    letterSpacing: '0.0025em'
  },
  '& input::-webkit-input-placeholder, & textarea::-webkit-input-placeholder': {
    color: '#90A4AE',
    opacity: 1,
    fontFamily: 'Rubik, sans-serif',
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: '20px',
    letterSpacing: '0.0025em'
  },
  '& .MuiInputLabel-root:not(.MuiInputLabel-shrink):not(.Mui-error):not(.Mui-focused)':
    {
      color: '#90A4AE',
      fontFamily: 'Rubik, sans-serif',
      fontWeight: 400,
      fontSize: '14px',
      lineHeight: '20px',
      letterSpacing: '0.0025em'
    }
}

const buttonShadow =
  '0px 3px 16px 2px rgba(144, 164, 174, 0.12), 0px 9px 12px 1px rgba(144, 164, 174, 0.14)'

export const styles = {
  dialogPaper: {
    '& > .MuiBox-root > .MuiIconButton-root': {
      color: '#90A4AE'
    }
  },
  root: {
    display: 'flex',
    width: '100%',
    maxWidth: { xs: '100%', sm: '580px', md: '1128px' },
    minHeight: { sm: '666px', md: '706px' },
    p: { xs: '12px 16px 16px', sm: '50px 90px', md: '60px 80px' },
    justifyContent: { xs: 'center', sm: 'center', md: 'space-between' },
    alignItems: 'center',
    gap: { xs: '24px', sm: '0px', md: '48px' },
    boxSizing: 'border-box',
    ...placeholderRule
  },
  titleDescription: {
    wrapper: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      mb: 0
    },
    title: {
      typography: { xs: 'h5', sm: 'h4' },
      color: 'primary.600',
      fontFamily: 'Rubik, sans-serif',
      maxWidth: '394px',
      lineHeight: { xs: '36px', sm: 1 },
      letterSpacing: 0,
      transform: { xs: 'translateY(-2px)', sm: 'none' },
      m: 0
    },
    description: {
      typography: 'body1',
      color: 'primary.700',
      maxWidth: '400px',
      lineHeight: '24px',
      letterSpacing: '0.5px',
      m: 0
    }
  },
  formWrapper: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    maxWidth: '400px',
    gap: '20px'
  },
  fieldGroup: {
    subject: {
      display: 'flex',
      flexDirection: 'column',
      width: '100%',
      gap: 0,
      '& .MuiFormControl-root': { m: 0, mt: '4px' },
      '& .MuiFormHelperText-root': { m: 0, mt: '2px', minHeight: 0 }
    },
    category: {
      display: 'flex',
      flexDirection: 'column',
      width: '100%',
      gap: 0,
      '& .MuiFormControl-root': { m: 0, mt: '4px' },
      '& .MuiFormHelperText-root': { m: 0, mt: '2px', minHeight: 0 }
    }
  },
  imgWrapper: {
    flex: '0 1 472px',
    maxWidth: '472px',
    display: { xs: 'none', md: 'flex' },
    alignItems: 'center',
    justifyContent: 'center'
  },
  img: {
    width: '100%',
    height: 'auto',
    maxHeight: '381px',
    objectFit: 'contain'
  },
  inputTitle: {
    typography: 'body2',
    color: 'primary.500',
    textAlign: 'left',
    m: 0
  },
  textAreaLabel: {
    typography: 'body2',
    color: '#607D8B',
    textAlign: 'left',
    m: 0,
    mb: '4px'
  },
  subjectWarning: {
    mt: '2px',
    color: 'warning.dark',
    typography: 'body2'
  },
  button: {
    alignSelf: { xs: 'stretch', sm: 'center' },
    mt: 0,
    width: { xs: '100%', sm: 'fit-content' },
    minWidth: { sm: '157px' },
    height: '48px',
    px: '24px',
    py: '7px',
    borderRadius: '4px',
    backgroundColor: '#263238',
    color: '#FFFFFF',
    fontFamily: 'Rubik, sans-serif',
    fontWeight: 500,
    fontSize: '16px',
    lineHeight: '24px',
    letterSpacing: '0.5px',
    textTransform: 'none',
    gap: '8px',
    boxShadow: buttonShadow,
    '&:hover': {
      backgroundColor: '#263238',
      boxShadow: buttonShadow
    }
  },
  textArea: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    width: '100%',
    gap: '4px',
    '& .MuiFormControl-root': { m: 0 },
    '& .MuiOutlinedInput-root': {
      minHeight: '101px',
      borderRadius: '4px',
      alignItems: 'flex-start',
      '& .MuiOutlinedInput-notchedOutline': {
        borderColor: '#B0BEC5'
      }
    },
    '& .MuiFormHelperText-root': {
      m: 0,
      minHeight: '19px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      color: '#90A4AE',
      fontSize: '14px',
      lineHeight: '19px'
    },
    '& .counter-row': {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: '8px',
      color: '#90A4AE',
      fontSize: '14px',
      lineHeight: '19px'
    }
  }
}
