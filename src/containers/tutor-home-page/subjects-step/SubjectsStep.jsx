import { useCallback, useState } from 'react'
import { createFilterOptions } from '@mui/material/Autocomplete'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useTranslation } from 'react-i18next'

import AsyncAutocomplete from '~/components/async-autocomlete/AsyncAutocomplete'
import SubjectSelectionControls from '~/components/subject-selection-controls/SubjectSelectionControls'
import useBreakpoints from '~/hooks/use-breakpoints'
import { useStepContext } from '~/context/step-context'
import img from '~/assets/img/tutor-home-page/become-tutor/study-category.svg'
import {
  getMockSubjectCategories,
  getMockSubjectsByCategory
} from '~/mocks/subjectSelection'
import { styles } from '~/containers/tutor-home-page/subjects-step/SubjectsStep.styles'

const emptySubjectIds = []

const SubjectsStep = ({ btnsBox, stepLabel }) => {
  const { t } = useTranslation()
  const { isMobile } = useBreakpoints()
  const [pendingSubject, setPendingSubject] = useState(null)
  const {
    stepData,
    handleStepData,
    subjectCategory: category,
    setSubjectCategory,
    subjectOptions,
    setSubjectOptions
  } = useStepContext()
  const selectedSubjectIds = stepData[stepLabel] ?? emptySubjectIds
  const selectedSubjects = selectedSubjectIds
    .map((id) => subjectOptions.find((option) => option._id === id))
    .filter(Boolean)

  const getSubjectsByCategory = useCallback(
    () => getMockSubjectsByCategory(category),
    [category]
  )

  const handleCategoryChange = (_, value) => {
    setSubjectCategory(value?._id ?? null)
    setPendingSubject(null)
  }

  const handleSubjectOptions = useCallback(
    (options) => {
      setSubjectOptions((currentOptions) => {
        const optionsById = new Map(
          currentOptions.map((option) => [option._id, option])
        )

        options.forEach((option) => optionsById.set(option._id, option))
        return Array.from(optionsById.values())
      })
    },
    [setSubjectOptions]
  )

  const handleSubjectChange = (_, value) => setPendingSubject(value)

  const handleAddSubject = () => {
    if (!pendingSubject || selectedSubjectIds.includes(pendingSubject._id)) {
      return
    }

    handleStepData(stepLabel, [...selectedSubjectIds, pendingSubject._id])
    setPendingSubject(null)
  }

  const handleDeleteSubject = (name) => {
    const subjectToDelete = selectedSubjects.find(
      (subject) => subject.name === name
    )

    if (subjectToDelete) {
      handleStepData(
        stepLabel,
        selectedSubjectIds.filter((id) => id !== subjectToDelete._id)
      )
    }
  }

  const filterSubjectOptions = useCallback(
    (options, state) =>
      createFilterOptions({ stringify: (option) => option.name })(
        options.filter((option) => !selectedSubjectIds.includes(option._id)),
        state
      ),
    [selectedSubjectIds]
  )

  return (
    <Box sx={styles.container}>
      <Box sx={styles.imgContainer}>
        <Box alt='Study category' component='img' src={img} sx={styles.img} />
      </Box>
      <Box sx={styles.rigthBox}>
        <Box sx={styles.contentBox}>
          <Typography sx={styles.description}>
            {t('becomeTutor.categories.title')}
          </Typography>
          <AsyncAutocomplete
            ListboxProps={{ style: { maxHeight: isMobile ? 176 : 128 } }}
            fetchCondition
            fetchOnFocus={!category}
            labelField='name'
            onChange={handleCategoryChange}
            service={getMockSubjectCategories}
            sx={styles.categoryAutocomplete}
            textFieldProps={{
              placeholder: t('becomeTutor.categories.mainSubjectsLabel'),
              sx: styles.autocompleteTextField
            }}
            value={category}
            valueField='_id'
          />
          <AsyncAutocomplete
            ListboxProps={{ style: { maxHeight: isMobile ? 176 : 128 } }}
            axiosProps={{ onResponse: handleSubjectOptions }}
            disabled={!category}
            fetchCondition={Boolean(category)}
            fetchOnFocus={!selectedSubjectIds.length}
            filterOptions={filterSubjectOptions}
            key={category ?? 'no-category'}
            labelField='name'
            onChange={handleSubjectChange}
            service={getSubjectsByCategory}
            sx={styles.subjectAutocomplete}
            textFieldProps={{
              placeholder: t('becomeTutor.categories.subjectLabel'),
              sx: styles.autocompleteTextField
            }}
            value={pendingSubject?._id ?? null}
            valueField='_id'
          />
          <SubjectSelectionControls
            addDisabled={
              !pendingSubject ||
              selectedSubjectIds.includes(pendingSubject?._id)
            }
            onAddSubject={handleAddSubject}
            onDeleteSubject={handleDeleteSubject}
            subjects={selectedSubjects}
          />
        </Box>
        {btnsBox}
      </Box>
    </Box>
  )
}

export default SubjectsStep
