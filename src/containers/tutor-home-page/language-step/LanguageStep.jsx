import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useTranslation } from 'react-i18next'

import { styles } from '~/containers/tutor-home-page/language-step/LanguageStep.styles'
import img from '~/assets/img/tutor-home-page/become-tutor/languages.svg'
import AppAutoComplete from '~/components/app-auto-complete/AppAutoComplete'
import { useStepContext } from '~/context/step-context'
import { LanguagesEnum } from '~/types'

const LanguageStep = ({ btnsBox, stepLabel }) => {
  const { t } = useTranslation()
  const { stepData, handleStepData } = useStepContext()

  return (
    <Box sx={styles.container}>
      <Box sx={styles.imgContainer}>
        <Box alt='' component='img' src={img} sx={styles.img} />
      </Box>
      <Box sx={styles.rigthBox}>
        <Box sx={styles.fields}>
          <Typography sx={styles.title}>
            {t('becomeTutor.language.title')}
          </Typography>
          <AppAutoComplete
            fullWidth
            getOptionLabel={(language) =>
              t(`common.languages.${language.toLowerCase()}`)
            }
            onChange={(_, value) => handleStepData(stepLabel, value)}
            options={Object.values(LanguagesEnum)}
            sx={styles.select}
            textFieldProps={{
              fullWidth: true,
              label: t('becomeTutor.language.autocompleteLabel')
            }}
            value={stepData[stepLabel] ?? null}
          />
        </Box>
        <Box sx={styles.buttons}>{btnsBox}</Box>
      </Box>
    </Box>
  )
}

export default LanguageStep
