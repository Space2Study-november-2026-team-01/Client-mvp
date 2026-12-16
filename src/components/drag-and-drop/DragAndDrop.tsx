import { FC, ReactNode } from 'react'
import { Box, Theme } from '@mui/material'
import { SystemStyleObject } from '@mui/system/styleFunctionSx'

import useUpload, { UploadResult } from '~/hooks/use-upload'
import { AddDocuments } from '~/types'

interface DragAndDropProps {
  emitter: (result: UploadResult) => void
  initialState?: File[]
  validationData: AddDocuments
  children: ReactNode
  style: {
    root: SystemStyleObject<Theme>
    uploadBox: SystemStyleObject<Theme>
    activeDrag: SystemStyleObject<Theme>
    uploadedPhoto?: SystemStyleObject<Theme>
  }
}

const DragAndDrop: FC<DragAndDropProps> = ({
  emitter,
  initialState = [],
  validationData,
  children,
  style
}) => {
  const { dragStart, dragLeave, dragDrop, isDrag } = useUpload({
    files: initialState,
    emitter,
    validationData
  })

  return (
    <Box
      onDragLeave={dragLeave}
      onDragOver={dragStart}
      onDragStart={dragStart}
      onDrop={dragDrop}
      sx={style.root}
    >
      <Box
        sx={{
          ...style.uploadBox,
          ...(initialState.length > 0 && style.uploadedPhoto),
          ...(isDrag && style.activeDrag)
        }}
      >
        {children}
      </Box>
    </Box>
  )
}

export default DragAndDrop
