import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import Box from '@mui/material/Box'
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded'

import Accordions from '~/components/accordion/Accordions'
import TitleWithDescription from '~/components/title-with-description/TitleWithDescription'
import { studentRoutes } from '~/router/constants/studentRoutes'
import { TypographyVariantEnum } from '~/types'

import { styles } from '~/containers/student-home-page/faq/Faq.styles'
import { accordionItems } from '~/containers/student-home-page/faq/accordionItems'

const Faq = () => {
  const { t } = useTranslation()
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null)

  return (
    <Box
      className='section'
      id={studentRoutes.navBar.faq.route}
      sx={styles.container}
    >
      <TitleWithDescription
        description={t('studentHomePage.faq.subtitle')}
        style={styles.titleWithDescription}
        title={t('studentHomePage.faq.title')}
      />
      <Accordions
        activeIndex={activeAccordion}
        descriptionVariant={TypographyVariantEnum.Body2}
        elevation={0}
        icon={<ExpandMoreRoundedIcon sx={styles.accordionIcon} />}
        items={accordionItems}
        onChange={(index) =>
          setActiveAccordion((activeIndex) =>
            activeIndex === index ? null : index
          )
        }
        sx={styles.accordion}
        titleVariant={TypographyVariantEnum.H6}
      />
    </Box>
  )
}

export default Faq
