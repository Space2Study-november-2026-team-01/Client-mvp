import { useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useTranslation } from 'react-i18next'

import AsyncAutocomplete from '~/components/async-autocomlete/AsyncAutocomplete'
import img from '~/assets/img/tutor-home-page/become-tutor/study-category.svg'
import { getMockCategories } from '~/mocks/tutoringCategories'
import { styles } from '~/containers/tutor-home-page/subjects-step/SubjectsStep.styles'

const SubjectsStep = ({ btnsBox }) => {
  const [category, setCategory] = useState(null)
  const { t } = useTranslation()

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
            fetchOnFocus
            labelField='name'
            onChange={(_, value) => setCategory(value)}
            service={getMockCategories}
            textFieldProps={{
              placeholder: t('becomeTutor.categories.mainSubjectsLabel'),
              sx: styles.autocompleteTextField
            }}
            value={category?._id ?? null}
            valueField='_id'
          />
        </Box>
        {btnsBox}
      </Box>
    </Box>
  )
}

export default SubjectsStep
