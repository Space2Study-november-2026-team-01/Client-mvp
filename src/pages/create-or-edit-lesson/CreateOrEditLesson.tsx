import { SyntheticEvent, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AxiosError, AxiosHeaders, AxiosResponse } from 'axios'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import AddIcon from '@mui/icons-material/Add'
import CloseIcon from '@mui/icons-material/Close'
import IconButton from '@mui/material/IconButton'

import Loader from '~/components/loader/Loader'
import AddResources from '~/containers/add-resources/AddResources'
import IconExtensionWithTitle from '~/components/icon-extension-with-title/IconExtensionWithTitle'
import { useModalContext } from '~/context/modal-context'
import AppButton from '~/components/app-button/AppButton'
import AppTextField from '~/components/app-text-field/AppTextField'
import FileEditor from '~/components/file-editor/FileEditor'
import PageWrapper from '~/components/page-wrapper/PageWrapper'
import CategoryDropdown from '~/containers/category-dropdown/CategoryDropdown'
import { useSnackBarContext } from '~/context/snackbar-context'
import useAxios from '~/hooks/use-axios'
import useForm from '~/hooks/use-form'
import { ResourceService } from '~/services/resource-service'

import { getErrorMessage } from '~/utils/error-with-message'
import { snackbarVariants } from '~/constants'
import {
  initialValues,
  defaultResponse,
  myResourcesPath,
  validations
} from '~/pages/create-or-edit-lesson/CreateOrEditLesson.constants'
import { findMockLesson } from '~/containers/my-resources/mock-lessons/mockLessonData'
import {
  columns,
  removeColumnRules
} from '~/containers/add-resources/AddAttachments.constants'
import { styles } from '~/pages/create-or-edit-lesson/CreateOrEditLesson.styles'
import { authRoutes } from '~/router/constants/authRoutes'
import {
  ButtonTypeEnum,
  ButtonVariantEnum,
  ComponentEnum,
  ErrorResponse,
  Lesson,
  LessonData,
  SizeEnum,
  TextFieldVariantEnum,
  Attachment,
  ResourcesTabsEnum,
  CategoryNameInterface
} from '~/types'

const CreateOrEditLesson = () => {
  const { t } = useTranslation()
  const { setAlert } = useSnackBarContext()

  const { openModal } = useModalContext()
  const navigate = useNavigate()
  const { id } = useParams()
  const [lessonLoadFailed, setLessonLoadFailed] = useState(false)
  const mockCreation =
    !id &&
    import.meta.env.DEV &&
    import.meta.env.VITE_MOCK_LESSON_CREATION === 'true'
  const mockEditing =
    !!id &&
    import.meta.env.DEV &&
    import.meta.env.VITE_MOCK_LESSON_EDITING === 'true'

  const handleResponseError = (error: ErrorResponse) => {
    setAlert({
      severity: snackbarVariants.error,
      message: error
        ? t(`errors.${error.code}`, {
            message: getErrorMessage(error.message)
          })
        : ''
    })
  }

  const handleResponse = () => {
    setAlert({
      severity: snackbarVariants.success,
      message: id
        ? t('lesson.successEditedLesson')
        : t('lesson.successAddedLesson')
    })
    navigate(authRoutes.myResources.root.path)
  }

  const handleMockSubmission = (): Promise<void> => {
    setAlert({
      severity: snackbarVariants.warning,
      message: 'lesson.mockNotSaved'
    })
    navigate(authRoutes.myResources.root.path)
    return Promise.resolve()
  }

  const handleAddAttachments = (attachments: Attachment[]) => {
    handleNonInputValueChange('attachments', attachments)
  }

  const handleOpenAddAttachmentsModal = () => {
    openModal({
      component: (
        <AddResources<Attachment>
          columns={columns}
          onAddResources={handleAddAttachments}
          removeColumnRules={removeColumnRules}
          requestService={ResourceService.getAttachments}
          resourceType={ResourcesTabsEnum.Attachments}
          resources={data.attachments}
        />
      )
    })
  }

  const handleRemoveAttachment = (attachmentToDelete: Attachment) => {
    handleNonInputValueChange(
      'attachments',
      data.attachments.filter(
        (attachment) => attachment._id !== attachmentToDelete._id
      )
    )
  }

  const handleEdit = (content: string) => {
    handleNonInputValueChange('content', content)
  }

  const addLesson = (): Promise<AxiosResponse<Lesson>> => {
    return ResourceService.addLesson(data)
  }

  const { fetchData: fetchAddLesson } = useAxios<Lesson, LessonData>({
    service: addLesson,
    fetchOnMount: false,
    defaultResponse,
    onResponse: handleResponse,
    onResponseError: handleResponseError
  })

  const editLesson = (): Promise<AxiosResponse<Lesson>> => {
    return ResourceService.editLesson(data, id).catch((error: unknown) => {
      if (!(error instanceof AxiosError) || !error.response) {
        setAlert({
          severity: snackbarVariants.error,
          message: 'errors.UNKNOWN_ERROR'
        })
      }
      if (error instanceof Error) throw error
      throw new Error('Failed to update lesson')
    })
  }

  const { fetchData: fetchEditedLesson } = useAxios<Lesson, LessonData>({
    service: editLesson,
    fetchOnMount: false,
    defaultResponse,
    onResponse: handleResponse,
    onResponseError: handleResponseError
  })

  const onCategoryChange = (
    _: SyntheticEvent,
    value: CategoryNameInterface | null
  ) => {
    handleNonInputValueChange('category', value?._id ?? null)
  }

  const {
    data,
    errors,
    handleInputChange,
    handleNonInputValueChange,
    handleSubmit
  } = useForm<LessonData>({
    initialValues,
    validations,
    onSubmit:
      mockCreation || mockEditing
        ? handleMockSubmission
        : id
          ? fetchEditedLesson
          : fetchAddLesson,
    submitWithData: true
  })

  const getLesson = (lessonId?: string): Promise<AxiosResponse<LessonData>> => {
    if (!mockEditing) {
      return ResourceService.getLesson(lessonId).catch((error: unknown) => {
        setLessonLoadFailed(true)
        if (error instanceof Error) throw error
        throw new Error('Failed to load lesson')
      })
    }

    const config = { headers: new AxiosHeaders() }
    const mockLesson = findMockLesson(lessonId)
    if (!mockLesson) {
      const response: AxiosResponse<ErrorResponse> = {
        data: {
          code: 'DOCUMENT_NOT_FOUND',
          message: 'Lesson not found',
          status: 404
        },
        status: 404,
        statusText: 'Not Found',
        headers: {},
        config
      }
      return Promise.reject(
        new AxiosError(
          'Lesson not found',
          'ERR_BAD_REQUEST',
          config,
          undefined,
          response
        )
      )
    }

    return Promise.resolve({
      data: mockLesson,
      status: 200,
      statusText: 'OK',
      headers: {},
      config
    })
  }

  const handleResponseLesson = (lesson: LessonData) => {
    for (const key in data) {
      const validKey = key as keyof LessonData
      handleNonInputValueChange(validKey, lesson[validKey])
    }
  }

  const {
    loading: getLessonLoading,
    error: getLessonError,
    fetchData: fetchDataLesson
  } = useAxios<LessonData, string>({
    service: getLesson,
    fetchOnMount: false,
    defaultResponse: initialValues,
    onResponse: handleResponseLesson,
    onResponseError: handleResponseError
  })

  useEffect(() => {
    if (id) {
      setLessonLoadFailed(false)
      void fetchDataLesson(id)
    }
  }, [id])

  if (getLessonLoading) {
    return <Loader pageLoad />
  }

  if (id && (getLessonError || lessonLoadFailed)) {
    return (
      <PageWrapper>
        <Alert severity='error'>{t('lesson.loadError')}</Alert>
        <AppButton component={Link} to={myResourcesPath}>
          {t('common.cancel')}
        </AppButton>
      </PageWrapper>
    )
  }

  const attachmentsList = data.attachments.map((attachment) => (
    <Box key={attachment.size} sx={styles.attachmentList.container}>
      <IconExtensionWithTitle
        size={attachment.size}
        title={attachment.fileName}
      />
      <IconButton onClick={() => handleRemoveAttachment(attachment)}>
        <CloseIcon />
      </IconButton>
    </Box>
  ))

  return (
    <PageWrapper>
      <Box
        component={ComponentEnum.Form}
        onSubmit={handleSubmit}
        sx={styles.root}
      >
        <AppTextField
          InputLabelProps={styles.titleLabel}
          InputProps={styles.titleInput(!!data.title.length)}
          errorMsg={t(errors.title)}
          fullWidth
          inputProps={{
            ...styles.input,
            'aria-label': t('lesson.labels.title'),
            'aria-required': true
          }}
          label={data.title ? '' : t('lesson.labels.title')}
          multiline
          onChange={handleInputChange('title')}
          value={data.title}
          variant={TextFieldVariantEnum.Standard}
        />
        <AppTextField
          InputLabelProps={styles.descriptionLabel}
          InputProps={styles.descriptionInput(!!data.description.length)}
          errorMsg={t(errors.description)}
          fullWidth
          inputProps={{
            ...styles.input,
            'aria-label': t('lesson.labels.description')
          }}
          label={data.description ? '' : t('lesson.labels.description')}
          multiline
          onChange={handleInputChange('description')}
          value={data.description}
          variant={TextFieldVariantEnum.Standard}
        />
        <CategoryDropdown
          category={data.category}
          label={t('lesson.labels.category')}
          onCategoryChange={onCategoryChange}
        />
        <Divider sx={styles.divider} />
        <AppButton
          onClick={handleOpenAddAttachmentsModal}
          sx={styles.addAttachments}
        >
          {t('lesson.labels.attachments')} <AddIcon sx={styles.addIcon} />
        </AppButton>
        <FileEditor onEdit={handleEdit} value={data.content} />
        {attachmentsList}
        <Divider sx={styles.divider} />
        <Box sx={styles.buttons}>
          <AppButton
            component={Link}
            size={SizeEnum.Large}
            to={myResourcesPath}
            variant={ButtonVariantEnum.Tonal}
          >
            {t('common.cancel')}
          </AppButton>
          <AppButton
            disabled={!data.title.trim() || !data.description.trim()}
            size={SizeEnum.Large}
            type={ButtonTypeEnum.Submit}
          >
            {t('common.save')}
          </AppButton>
        </Box>
      </Box>
    </PageWrapper>
  )
}

export default CreateOrEditLesson
