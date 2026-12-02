const layout = {
  display: 'flex',
  flexDirection: 'column'
}

export const styles = {
  root: {
    minHeight: '100vh',
    '@supports (min-height: 100dvh)': {
      minHeight: '100dvh'
    },
    color: 'primary.900',
    backgroundColor: 'backgroundColor',
    ...layout
  },
  content: {
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    ...layout
  }
}
