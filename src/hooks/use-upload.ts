import { ChangeEvent, DragEvent, useState } from 'react'
import { AddDocuments } from '~/types'
import { filesValidation } from '~/utils/validations/files'

export interface UploadResult {
  files: File[]
  error?: string
}

interface UseUploadParams {
  files: File[]
  validationData: AddDocuments
  emitter: (result: UploadResult) => void
}

const useUpload = ({ files, validationData, emitter }: UseUploadParams) => {
  const [isDrag, setIsDrag] = useState(false)

  const dragStart = (e: DragEvent<HTMLElement>) => {
    e.preventDefault()
    setIsDrag(true)
  }

  const dragLeave = (e: DragEvent<HTMLElement>) => {
    e.preventDefault()
    setIsDrag(false)
  }

  const dragDrop = (e: DragEvent<HTMLElement>) => {
    e.preventDefault()
    const newFiles = [...files, ...e.dataTransfer.files].slice(
      0,
      validationData.maxQuantityFiles
    )
    const error = filesValidation(newFiles, validationData)
    setIsDrag(false)
    emitter({ files: error ? files : newFiles, error })
  }

  const addFiles = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    const newFiles = [...files, ...Array.from(e.target.files ?? [])].slice(
      0,
      validationData.maxQuantityFiles
    )
    const error = filesValidation(newFiles, validationData)
    emitter({ files: error ? files : newFiles, error })
  }

  const deleteFile = (file: File) => {
    const newFiles = files.filter((item) => item !== file)
    emitter({
      files: newFiles,
      error: filesValidation(newFiles, validationData)
    })
  }

  return {
    dragStart,
    dragLeave,
    dragDrop,
    addFiles,
    deleteFile,
    isDrag
  }
}

export default useUpload
