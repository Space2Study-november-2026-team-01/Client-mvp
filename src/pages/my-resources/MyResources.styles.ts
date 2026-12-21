import palette from '~/styles/app-theme/app.pallete'
import { TypographyVariantEnum } from '~/types'

export const styles = {
  newLessonButton: {
    alignSelf: 'flex-start',
    height: '48px',
    pt: '12px',
    pr: '16px',
    pb: '12px',
    pl: '20px',
    gap: '12px',
    borderRadius: '4px',
    backgroundColor: palette.primary[900],
    color: palette.basic.white,
    typography: 'button',
    fontFamily: 'Rubik, sans-serif',
    fontWeight: 500,
    fontSize: '16px',
    lineHeight: '24px',
    letterSpacing: '0.5px',
    textTransform: 'none',
    boxShadow: 'none',
    '& .MuiButton-endIcon': {
      ml: 0,
      color: palette.basic.white
    },
    '&:hover': {
      backgroundColor: palette.primary[800],
      boxShadow: 'none'
    }
  } as const,
  title: {
    typography: TypographyVariantEnum.H4,
    mb: '40px'
  },
  tabs: {
    root: {
      '& > button:last-child': {
        position: 'relative'
      },
      '& > button:last-child:before': {
        content: '" "',
        position: 'absolute',
        height: '32px',
        left: '0',
        borderLeft: `1px solid ${palette.primary[100]}`
      }
    },
    tab: { minWidth: '150px' }
  }
}
