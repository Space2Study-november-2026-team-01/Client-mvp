import { AddDocuments } from '~/types'

export const filesValidation = (
  files: File[],
  validationData: AddDocuments
): string | undefined => {
  if (files.some((file) => file.size > validationData.maxFileSize)) {
    return validationData.fileSizeError
  }

  if (
    files.reduce((total, file) => total + file.size, 0) >
    validationData.maxAllFilesSize
  ) {
    return validationData.allFilesSizeError
  }

  if (
    files.length > 0 &&
    !files.every((file) =>
      validationData.filesTypes.some((type) => file.type === type)
    )
  ) {
    return validationData.typeError
  }
}
