import { useEffect } from 'react'
import Container from '@mui/material/Container'

import { useAppSelector } from '~/hooks/use-redux'
import { useModalContext } from '~/context/modal-context'
import UserStepsWrapper from '~/components/user-steps-wrapper/UserStepsWrapper'
import FindBlock from '~/components/find-block/FindBlock'
import Faq from '~/containers/student-home-page/faq/Faq'
import PopularCategories from '~/containers/popular-categories/PopularCategories'

import { translationKey } from '~/components/find-block/find-tutor-constants'

const StudentHome = () => {
  const { openModal } = useModalContext()
  const { isFirstLogin, userRole } = useAppSelector((state) => state.appMain)

  useEffect(() => {
    if (isFirstLogin) {
      openModal({
        component: <UserStepsWrapper userRole={userRole} />,
        paperProps: {
          sx: {
            maxHeight: { sm: '673px' },
            height: '100%',
            maxWidth: '1130px',
            width: '100%',
            '@media (min-width:600px) and (max-width:1023.98px)': {
              width: '552px',
              maxWidth: 'calc(100vw - 64px)',
              height: '622px',
              maxHeight: 'calc(100vh - 64px)'
            }
          }
        }
      })
    }
  }, [openModal, isFirstLogin, userRole])

  return (
    <Container data-testid='studentHome' sx={{ flex: 1 }}>
      <FindBlock translationKey={translationKey} />
      <PopularCategories role={userRole} translationKey='studentHomePage' />
      <Faq />
    </Container>
  )
}

export default StudentHome
