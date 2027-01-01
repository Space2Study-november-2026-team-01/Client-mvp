import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import resources from '~/constants/translations'

void i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  ns: ['translations'],
  // Keep the app's "ua" language code while using Ukrainian plural rules.
  fallbackLng: { ua: ['uk', 'dev'], default: ['dev'] }
})

i18n.languages = ['en', 'ua']

export default i18n
