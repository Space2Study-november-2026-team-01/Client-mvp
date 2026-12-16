import { FC, ReactElement } from 'react'
import { useTranslation } from 'react-i18next'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import ListItem from '@mui/material/ListItem'
import List from '@mui/material/List'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import CloseIcon from '@mui/icons-material/Close'
import { Theme } from '@mui/material'
import { SystemStyleObject } from '@mui/system/styleFunctionSx'

import useUpload from '~/hooks/use-upload'

import { styles } from '~/components/file-uploader/FileUploader.styles'
import {
  AddDocuments,
  ButtonVariantEnum,
  ComponentEnum,
  InputEnum,
  SizeEnum
} from '~/types'
import { UploadResult } from '~/hooks/use-upload'

type UploadEmitter = (result: UploadResult) => void

interface FileUploaderProps {
  buttonText: string
  emitter: UploadEmitter
  initialState: File[]
  initialError: string
  validationData: AddDocuments
  isImages?: boolean
  sx?: {
    root?: SystemStyleObject<Theme>
    button?: SystemStyleObject<Theme>
    fileSize?: SystemStyleObject<Theme>
    error?: SystemStyleObject<Theme>
    filesList?: SystemStyleObject<Theme>
    fileListItem?: SystemStyleObject<Theme>
  }
  variant?: ButtonVariantEnum
  icon?: ReactElement
  endAdornment?: ReactElement
}

const FileUploader: FC<FileUploaderProps> = ({
  buttonText,
  emitter,
  initialState = [],
  initialError = '',
  validationData,
  isImages = false,
  sx = {},
  variant,
  icon,
  endAdornment
}) => {
  const { t } = useTranslation()

  const { addFiles, deleteFile } = useUpload({
    files: initialState,
    emitter: emitter,
    validationData
  })

  const filesList = initialState.map((item: File) => (
    <ListItem
      key={`${item.name}-${item.lastModified}`}
      sx={{ ...styles.listItem, ...sx.fileListItem }}
    >
      <Typography sx={styles.fileName}>{item.name}</Typography>
      <IconButton
        data-testid='delete-file'
        onClick={() => deleteFile(item)}
        size={SizeEnum.Small}
      >
        <CloseIcon sx={styles.close} />
      </IconButton>
    </ListItem>
  ))

  const uploadButton = (
    <Button component={ComponentEnum.Label} sx={sx.button} variant={variant}>
      {isImages && <CloudUploadIcon sx={styles.icon} />}
      {buttonText}
      {icon}
      <input
        accept={isImages ? validationData.filesTypes.join(',') : undefined}
        hidden
        multiple={validationData.maxQuantityFiles > 1}
        onChange={addFiles}
        type={InputEnum.File}
      />
    </Button>
  )

  return (
    <>
      <Box sx={sx.root}>
        {initialState.length && isImages ? (
          <List
            sx={{
              ...styles.filesList,
              ...sx.filesList,
              ...(endAdornment
                ? { width: 'calc(100% - 43px)', flexShrink: 0 }
                : {})
            }}
          >
            {filesList}
          </List>
        ) : (
          uploadButton
        )}
        {initialState.length > 0 && endAdornment}
      </Box>
      {isImages && (
        <>
          <Typography sx={sx.fileSize ?? styles.fileSize}>
            {`${t('errorMessages.fileSize', { size: '10' })} ${t(
              'common.megabytes'
            )}`}
          </Typography>
          {initialError && (
            <Typography sx={sx.error ?? styles.error}>
              {t(initialError)}
            </Typography>
          )}
        </>
      )}
    </>
  )
}

export default FileUploader
