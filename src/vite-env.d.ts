/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_PATH: string
  readonly VITE_GMAIL_CLIENT_ID: string
  readonly VITE_APP_IMG_URL: string
  readonly VITE_APP_IMG_USER_URL: string
  readonly VITE_APP_TINY_MCE_API_KEY: string
  readonly VITE_MOCK_LESSON_CREATION?: string
  readonly VITE_MOCK_LESSON_EDITING?: string
  readonly VITE_MOCK_LESSON_DELETION?: string
  readonly VITE_MOCK_LESSON_VIEW?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
