import { useTranslation } from 'react-i18next'

import AppButton from '~/components/app-button/AppButton'
import AppChipList from '~/components/app-chips-list/AppChipList'
import { styles } from '~/components/subject-selection-controls/SubjectSelectionControls.styles'

const SubjectSelectionControls = ({
  addDisabled,
  onAddSubject,
  onDeleteSubject,
  subjects
}) => {
  const { t } = useTranslation()

  return (
    <>
      <AppButton
        disabled={addDisabled}
        onClick={onAddSubject}
        sx={styles.addSubjectButton}
      >
        {t('becomeTutor.categories.btnText')}
      </AppButton>
      {subjects.length > 0 && (
        <AppChipList
          defaultQuantity={2}
          handleChipDelete={onDeleteSubject}
          items={subjects.map((subject) => subject.name)}
          wrapperStyle={styles.subjectChips}
        />
      )}
    </>
  )
}

export default SubjectSelectionControls
