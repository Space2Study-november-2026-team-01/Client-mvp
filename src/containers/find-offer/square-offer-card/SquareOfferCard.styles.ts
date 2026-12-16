import { UserProfileInfoSx } from '~/types'

const profile: UserProfileInfoSx = {
  avatar: { width: 64, height: 64 },
  root: { flexDirection: 'row', alignItems: 'center', gap: 2, minWidth: 0 }
}

export const styles = {
  card: {
    flexDirection: 'column',
    gap: 2,
    p: 2.5,
    minWidth: 0,
    overflowWrap: 'anywhere'
  },
  header: { display: 'flex', alignItems: 'flex-start', gap: 1 },
  profile,
  bookmark: { ml: 'auto', flexShrink: 0, color: 'primary.900' },
  title: {
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: 2,
    overflow: 'hidden'
  },
  stats: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 1,
    mt: 'auto'
  },
  rating: { textAlign: 'right', ml: 'auto' },
  ratingValue: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 0.5
  },
  star: { color: 'basic.yellow' },
  actions: { display: 'grid', gap: 1 },
  modal: { display: 'grid', gap: 2, maxWidth: 520 },
  description: { whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }
}
