import { isAxiosError } from 'axios'
import { ErrorResponse } from '~/types'

export const getServiceErrorKey = (error: unknown) => {
  const code = isAxiosError<ErrorResponse>(error)
    ? error.response?.data?.code
    : undefined

  return `errors.${code || 'UNKNOWN_ERROR'}`
}

export const getErrorMessage = (message: string) => {
  const errorsList = message
    .slice(message.indexOf(':') + 1)
    .trim()
    .split(',')
  const errorListWithoutDuplications = new Set(
    errorsList.map((error) => error.split(':')[1])
  )
  return Array.from(errorListWithoutDuplications).join(',')
}
