import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import MuiLink from '@mui/material/Link'
import Typography from '@mui/material/Typography'

import Loader from '~/components/loader/Loader'
import PageWrapper from '~/components/page-wrapper/PageWrapper'
import { findMockLesson } from '~/containers/my-resources/mock-lessons/mockLessonData'
import { authRoutes } from '~/router/constants/authRoutes'
import { ResourceService } from '~/services/resource-service'
import { LessonData } from '~/types'
import { createUrlPath } from '~/utils/helper-functions'

type LessonState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'loaded'; id: string; lesson: LessonData }

const ViewLesson = () => {
  const { id } = useParams()
  const { t } = useTranslation()
  const [state, setState] = useState<LessonState>({ status: 'loading' })

  useEffect(() => {
    let active = true
    setState({ status: 'loading' })

    if (!id) {
      setState({ status: 'error' })
    } else if (
      import.meta.env.DEV &&
      import.meta.env.VITE_MOCK_LESSON_VIEW === 'true'
    ) {
      const lesson = findMockLesson(id)
      setState(lesson ? { status: 'loaded', id, lesson } : { status: 'error' })
    } else {
      ResourceService.getLesson(id)
        .then(({ data }) => {
          if (active) setState({ status: 'loaded', id, lesson: data })
        })
        .catch(() => {
          if (active) setState({ status: 'error' })
        })
    }

    return () => {
      active = false
    }
  }, [id])

  if (
    state.status === 'loading' ||
    (state.status === 'loaded' && state.id !== id)
  ) {
    return <Loader pageLoad />
  }

  return (
    <PageWrapper>
      {state.status === 'error' || !id ? (
        <Alert severity='error'>{t('lesson.loadError')}</Alert>
      ) : (
        <>
          <Typography component='h1' variant='h4'>
            <MuiLink
              component={Link}
              to={createUrlPath(authRoutes.myResources.editLesson.path, id)}
            >
              {state.lesson.title}
            </MuiLink>
          </Typography>
          <Typography sx={{ mt: 3, whiteSpace: 'pre-wrap' }}>
            {state.lesson.description}
          </Typography>
        </>
      )}
    </PageWrapper>
  )
}

export default ViewLesson
