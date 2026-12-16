import { UserProfileInfoSx } from '~/types'

const inlineProfile: UserProfileInfoSx = {
  root: { flexDirection: { xs: 'row', md: 'column' }, alignItems: 'flex-start' }
}

export const styles = {
  container: {
    display: 'grid',
    gap: 2,
    gridTemplateColumns: 'minmax(0, 1fr)'
  },
  grid: {
    gridTemplateColumns: {
      sm: 'repeat(2, minmax(0, 1fr))',
      lg: 'repeat(3, minmax(0, 1fr))'
    }
  },
  card: {
    display: 'grid',
    gridTemplateAreas: '"profile" "details" "price"',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gridTemplateRows: 'auto 1fr auto',
    gap: 2,
    p: { xs: 2, sm: 3 },
    overflowWrap: 'anywhere'
  },
  inlineCard: {
    gridTemplateAreas: { md: '"profile details price"' },
    gridTemplateColumns: { md: 'minmax(0, 160px) minmax(0, 1fr) auto' },
    gridTemplateRows: { md: 'auto' },
    alignItems: 'start'
  },
  profile: { gridArea: 'profile', minWidth: 0 },
  inlineProfile,
  details: {
    gridArea: 'details',
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
    minWidth: 0
  },
  price: { gridArea: 'price', fontWeight: 600 }
}
