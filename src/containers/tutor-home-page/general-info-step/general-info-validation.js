import { nameField, textField } from '~/utils/validations/common'

export const SUMMARY_MAX = 100

export const buildGeneralInfoErrors = (values = {}) => {
  const summary = values.professionalSummary || ''

  return {
    firstName: nameField((values.firstName || '').trim()),
    lastName: nameField((values.lastName || '').trim()),
    country: values.country ? '' : 'common.errorMessages.emptyField',
    city: values.city ? '' : 'common.errorMessages.emptyField',
    professionalSummary: textField(0, SUMMARY_MAX)(summary) || ''
  }
}

export const hasGeneralInfoErrors = (values) =>
  Object.values(buildGeneralInfoErrors(values)).some(Boolean)
