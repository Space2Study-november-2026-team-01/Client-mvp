import { useTranslation } from 'react-i18next'

import TitleBlock from '~/components/title-block/TitleBlock'
import icon from '~/assets/img/find-offer/subject_icon.png'
import AppButton from '~/components/app-button/AppButton'
import useBreakpoints from '~/hooks/use-breakpoints'
import CreateOfferForm from '~/containers/find-offer/create-offer-form/CreateOfferForm'
import { useModalContext } from '~/context/modal-context'
import { useAppSelector } from '~/hooks/use-redux'
import { translationKey } from '~/containers/find-offer/constants'
import { UserRoleEnum } from '~/types'

const OfferRequestBlock = () => {
  const { t } = useTranslation()
  const { isMobile } = useBreakpoints()
  const { openModal, closeModal } = useModalContext()
  const { userRole } = useAppSelector((state) => state.appMain)

  if (userRole !== UserRoleEnum.Student && userRole !== UserRoleEnum.Tutor) {
    return null
  }

  const handleOpenDrawer = () => {
    openModal({
      component: <CreateOfferForm onClose={closeModal} role={userRole} />,
      paperProps: { 'aria-labelledby': 'create-offer-title' }
    })
  }

  return (
    <TitleBlock img={icon} translationKey={translationKey}>
      <AppButton
        fullWidth={isMobile}
        onClick={handleOpenDrawer}
        sx={{ py: '14px' }}
      >
        {t(`offerPage.createOffer.buttonTitles.${userRole}`)}
      </AppButton>
    </TitleBlock>
  )
}

export default OfferRequestBlock
