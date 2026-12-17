export const styles = {
  addSubjectButton: {
    gridArea: { xs: 'addSubject', sm: 'auto' },
    width: '100%',
    minHeight: '32px',
    px: '8px',
    py: '4px',
    borderRadius: '4px',
    backgroundColor: 'primary.100',
    color: 'primary.900',
    boxShadow: 'none',
    fontSize: '14px',
    fontWeight: 600,
    lineHeight: '20px',
    textTransform: 'none',
    '&:hover': {
      backgroundColor: 'primary.200',
      boxShadow: 'none'
    },
    '&.Mui-disabled': {
      backgroundColor: 'primary.100',
      color: 'primary.500'
    }
  },
  subjectChips: {
    gridArea: { xs: 'chips', sm: 'auto' },
    width: '100%',
    minWidth: 0
  }
}
