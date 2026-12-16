export const styles = {
  section: { mt: { xs: 4, md: 6 }, pb: 4 },
  title: { mb: 3 },
  grid: {
    display: 'grid',
    gridTemplateColumns: {
      xs: 'minmax(0, 1fr)',
      sm: 'repeat(2, minmax(0, 1fr))',
      md: 'repeat(3, minmax(0, 1fr))'
    },
    gap: 2
  },
  card: {
    alignItems: 'center',
    gap: 2,
    minWidth: 0,
    p: 2,
    '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.900' }
  },
  icon: {
    alignItems: 'center',
    borderRadius: 1,
    display: 'flex',
    flexShrink: 0,
    height: 48,
    justifyContent: 'center',
    width: 48
  },
  details: { minWidth: 0, overflowWrap: 'anywhere' },
  action: { display: 'flex', justifyContent: 'center', mt: 3 }
}
