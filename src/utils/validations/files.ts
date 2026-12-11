import { AddDocuments } from '~/types'

export const filesValidation = (
  files: File[],
  validationData: AddDocuments
): string | undefined => {
  let error: string | undefined

  if (files.some((file) => file.size > validationData.maxFileSize)) {
    error = validationData.fileSizeError
  }

  if (
    files.reduce((total, file) => total + file.size, 0) >
    validationData.maxAllFilesSize
  ) {
    error = validationData.allFilesSizeError
  }

  if (
    files.length > 0 &&
    !files.every((file) =>
      validationData.filesTypes.some((type) => file.type === type)
    )
  ) {
    error = validationData.typeError
  }

  return error
}
