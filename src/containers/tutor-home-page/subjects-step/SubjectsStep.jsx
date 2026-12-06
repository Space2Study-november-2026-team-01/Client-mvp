import { useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useTranslation } from 'react-i18next'

import AsyncAutocomplete from '~/components/async-autocomlete/AsyncAutocomplete'
import useBreakpoints from '~/hooks/use-breakpoints'
import img from '~/assets/img/tutor-home-page/become-tutor/study-category.svg'
import { getMockSubjects } from '~/mocks/tutoringCategories'
import { styles } from '~/containers/tutor-home-page/subjects-step/SubjectsStep.styles'

const SubjectsStep = ({ btnsBox }) => {
  const [categoryOption, setCategoryOption] = useState(null)
  const [subject, setSubject] = useState(null)
  const { t } = useTranslation()
  const { isMobile } = useBreakpoints()
  const listboxProps = {
    style: { maxHeight: isMobile ? 176 : 128 }
  }

  const renderSubjectOption = (props, option) => (
    <Box component='li' sx={styles.subjectOption} {...props}>
      <Box component='span'>{option.name}</Box>
      <Box component='span' sx={styles.subjectOptionCategory}>
        {t('becomeTutor.categories.categoryLabel', {
          category: option.category.name
        })}
      </Box>
    </Box>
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
            ListboxProps={listboxProps}
            fetchOnFocus
            getOptionLabel={(option) => option.category.name}
            onChange={(_, value) => setCategoryOption(value)}
            renderOption={renderSubjectOption}
            service={getMockSubjects}
            sx={styles.categoryAutocomplete}
            textFieldProps={{
              placeholder: t('becomeTutor.categories.mainSubjectsLabel'),
              sx: styles.autocompleteTextField
            }}
            value={categoryOption?._id ?? null}
            valueField='_id'
          />
          <AsyncAutocomplete
            ListboxProps={listboxProps}
            fetchOnFocus
            labelField='name'
            onChange={(_, value) => setSubject(value)}
            renderOption={renderSubjectOption}
            service={getMockSubjects}
            sx={styles.subjectAutocomplete}
            textFieldProps={{
              placeholder: t('becomeTutor.categories.subjectLabel'),
              sx: styles.autocompleteTextField
            }}
            value={subject?._id ?? null}
            valueField='_id'
          />
        </Box>
        {btnsBox}
      </Box>
    </Box>
  )
}

export default SubjectsStep
