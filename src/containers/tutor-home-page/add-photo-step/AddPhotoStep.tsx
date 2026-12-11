import { FC, ReactNode, useEffect, useState } from 'react'
import { Box, Typography } from '@mui/material'
import DoneRoundedIcon from '@mui/icons-material/DoneRounded'
import { useTranslation } from 'react-i18next'

import DragAndDrop from '~/components/drag-and-drop/DragAndDrop'
import FileUploader from '~/components/file-uploader/FileUploader'
import { validationData } from '~/containers/tutor-home-page/add-photo-step/constants'
import { useStepContext } from '~/context/step-context'
import { userService } from '~/services/user-service'
import { ButtonVariantEnum } from '~/types'

import { style } from '~/containers/tutor-home-page/add-photo-step/AddPhotoStep.style'

interface AddPhotoStepProps {
  btnsBox?: ReactNode
  stepLabel?: string
}

interface PhotoUploadResult {
  files: File[]
  error?: string
}

const AddPhotoStep: FC<AddPhotoStepProps> = ({ btnsBox, stepLabel }) => {
  const { t } = useTranslation()
  const stepContext = useStepContext()
  const storedPhoto = stepLabel ? stepContext?.stepData?.[stepLabel] : undefined
  const [files, setFiles] = useState<File[]>(() =>
    Array.isArray(storedPhoto)
      ? storedPhoto.filter((item): item is File => item instanceof File)
      : []
  )
  const [fileError, setFileError] = useState('')
  const [previewUrl, setPreviewUrl] = useState('')

  const savePhoto = async (file: File) => {
    try {
      const { data } = await userService.uploadPhoto(file)
      stepContext?.handleStepData(stepLabel, [data.photo])
    } catch {
      setFiles([])
      setFileError('becomeTutor.photo.uploadError')
      stepContext?.handleStepData(stepLabel, [])
    }
  }

  const handleUpload = ({ files: nextFiles, error }: PhotoUploadResult) => {
    setFiles(nextFiles)
    setFileError(error || '')

    if (!stepLabel) return

    if (error || !nextFiles[0]) {
      stepContext?.handleStepData(stepLabel, [])
      return
    }

    void savePhoto(nextFiles[0])
  }

  useEffect(() => {
    const file = files[0]
    if (!file) {
      setPreviewUrl('')
      return
    }

    const url = URL.createObjectURL(file)
    setPreviewUrl(url)

    return () => URL.revokeObjectURL(url)
  }, [files])

  return (
    <Box sx={style.root}>
      <Box sx={style.imgContainer}>
        <DragAndDrop
          emitter={handleUpload}
          initialState={files}
          style={{
            root: style.imgContainer,
            uploadBox: style.uploadBox,
            activeDrag: style.activeDrag,
            uploadedPhoto: style.uploadedPhoto
          }}
          validationData={validationData}
        >
          {previewUrl ? (
            <Box
              alt={t('becomeTutor.photo.imageAlt')}
              component='img'
              src={previewUrl}
              sx={style.img}
            />
          ) : (
            <Typography sx={style.placeholder}>
              {t('becomeTutor.photo.placeholder')}
            </Typography>
          )}
        </DragAndDrop>
      </Box>

      <Box sx={style.rigthBox}>
        <Box>
          <Typography sx={style.description}>
            {t('becomeTutor.photo.description')}
          </Typography>
          <FileUploader
            buttonText={t('becomeTutor.photo.button')}
            emitter={handleUpload}
            endAdornment={
              <DoneRoundedIcon sx={style.fileUploader.endAdornment} />
            }
            initialError={fileError}
            initialState={files}
            isImages
            sx={style.fileUploader}
            validationData={validationData}
            variant={ButtonVariantEnum.Contained}
          />
        </Box>
        {btnsBox}
      </Box>
    </Box>
  )
}

export default AddPhotoStep
