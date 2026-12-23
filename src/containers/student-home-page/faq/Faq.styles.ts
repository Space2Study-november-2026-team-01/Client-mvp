import { AccordionSx } from '~/types'

const accordionShadow = '0px 3px 16px 2px rgba(144, 164, 174, 0.12)'

export const accordionStyles: AccordionSx = {
  withIcon: {
    root: {
      width: '100%',
      maxWidth: '928px',
      mx: 'auto',
      alignSelf: 'center',
      display: 'flex',
      flexDirection: 'column',
      gap: { xs: '12px', md: '16px' }
    },
    accordion: {
      borderRadius: 0,
      backgroundColor: '#FFFFFF',
      boxShadow: accordionShadow,
      mb: 0,
      '&::before': {
        display: 'none'
      }
    },
    active: {
      backgroundColor: '#FFFFFF',
      boxShadow: accordionShadow
    },
    inactive: {
      backgroundColor: '#FFFFFF',
      boxShadow: accordionShadow
    },
    summary: {
      minHeight: { xs: '56px', md: '76px' },
      px: { xs: '16px', md: '32px' },
      py: { xs: '16px', md: '24px' },
      '& .MuiAccordionSummary-content': {
        my: 0,
        mr: '10px'
      },
      '& .MuiAccordionSummary-expandIconWrapper': {
        width: '24px',
        height: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      },
      '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
        transform: 'rotate(180deg)'
      }
    },
    titleActive: {
      fontFamily: 'Rubik, sans-serif',
      fontWeight: 500,
      fontSize: { xs: '16px', md: '20px' },
      lineHeight: { xs: '24px', md: '28px' },
      letterSpacing: '0.15px',
      color: '#263238'
    },
    titleInactive: {
      fontFamily: 'Rubik, sans-serif',
      fontWeight: 500,
      fontSize: { xs: '16px', md: '20px' },
      lineHeight: { xs: '24px', md: '28px' },
      letterSpacing: '0.15px',
      color: '#263238'
    },
    details: {
      px: { xs: '16px', md: '32px' },
      pt: 0,
      pb: { xs: '16px', md: '24px' }
    },
    description: {
      color: 'primary.700',
      fontWeight: 400
    }
  }
}

export const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    my: '50px',
    width: '100%'
  },
  accordion: accordionStyles,
  accordionIcon: {
    color: '#919596',
    fontSize: '24px'
  },
  titleWithDescription: {
    wrapper: {
      width: '100%',
      maxWidth: '1128px',
      mx: 'auto',
      textAlign: 'center',
      mb: '32px'
    },
    title: {
      width: '100%',
      typography: { xs: 'h4' },
      fontFamily: 'Rubik, sans-serif',
      fontWeight: 500,
      fontSize: { xs: 'clamp(19px, 5.8vw, 28px)', md: '32px' },
      lineHeight: { xs: 1.1, md: 1 },
      letterSpacing: '0.0025em',
      color: '#263238'
    },
    description: {
      width: '100%',
      maxWidth: { md: '736px' },
      mx: 'auto',
      mt: '8px',
      typography: { xs: 'body1' },
      fontFamily: 'Rubik, sans-serif',
      fontWeight: 400,
      fontSize: '16px',
      lineHeight: '24px',
      letterSpacing: '0.5px',
      color: '#263238'
    }
  }
}
