import { fadeAnimation } from '~/styles/app-theme/custom-animations'

export const styles = {
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '40px',
    height: { sm: '485px' },
    paddingBottom: { xs: '30px', sm: '0px' },
    ...fadeAnimation
  },
  imgContainer: {
    display: 'flex',
    flex: 1,
    maxWidth: '432px',
    aspectRatio: { xs: '4/3', sm: 'auto' },
    pb: { xs: '16px', sm: '52px' }
  },
  img: {
    width: '100%',
    m: { sm: 0, xs: '0 auto' }
  },
  rigthBox: {
    maxWidth: '432px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: 0,
    m: { md: 0, xs: '0 auto' },
    pt: 0
  },
  fieldsBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    overflowY: 'auto',
    minHeight: 0,
    pr: '12px'
  },
  helper: {
    display: 'block',
    mb: '4px',
    color: 'primary.600'
  },
  summary: {
    position: 'relative'
  },
  summaryField: {
    '& .MuiInputBase-root': {
      alignItems: 'flex-start'
    },
    '& textarea': {
      paddingRight: '64px'
    }
  },
  counter: {
    position: 'absolute',
    right: 14,
    top: 10,
    color: 'primary.500',
    pointerEvents: 'none',
    lineHeight: 1
  }
}
