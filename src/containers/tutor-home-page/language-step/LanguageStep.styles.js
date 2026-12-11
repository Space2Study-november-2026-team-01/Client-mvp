import { fadeAnimation } from '~/styles/app-theme/custom-animations'

export const styles = {
  container: {
    display: 'flex',
    flexDirection: { xs: 'column', sm: 'row' },
    justifyContent: { xs: 'flex-start', sm: 'space-between' },
    gap: { xs: 0, sm: '40px' },
    height: { sm: '485px' },
    width: '100%',
    ...fadeAnimation
  },
  imgContainer: {
    display: 'flex',
    flex: { sm: '1 1 432px' },
    order: { xs: 2, sm: 1 },
    maxWidth: '432px',
    width: '100%',
    mx: { xs: 'auto', sm: 0 },
    aspectRatio: { xs: '4/3', sm: 'auto' },
    pb: { xs: '16px', sm: '52px' },
    alignSelf: { sm: 'start' }
  },
  img: {
    width: '100%',
    m: { sm: 0, xs: '0 auto' }
  },
  rigthBox: {
    display: { xs: 'contents', sm: 'flex' },
    flex: { sm: '1 1 432px' },
    flexDirection: 'column',
    justifyContent: 'space-between',
    order: { xs: 1, sm: 2 },
    maxWidth: '432px',
    width: '100%',
    minWidth: 0,
    pt: 0
  },
  fields: {
    display: { xs: 'contents', sm: 'block' },
    width: '100%',
    maxWidth: '432px'
  },
  title: {
    order: { xs: 1, sm: 0 },
    maxWidth: '432px',
    width: '100%',
    mx: { xs: 'auto', sm: 0 },
    mb: '20px'
  },
  select: {
    order: { xs: 3, sm: 0 },
    width: '100%',
    maxWidth: '432px',
    mx: { xs: 'auto', sm: 0 },
    mb: '30px'
  },
  buttons: {
    order: { xs: 4, sm: 0 },
    width: '100%',
    maxWidth: '432px',
    mx: { xs: 'auto', sm: 0 }
  }
}
