export const URLs = {
  offers: {
    post: '/offers'
  },
  example: {
    get: '/example'
  },
  auth: {
    login: '/auth/login',
    googleAuth: '/auth/google-auth',
    signup: '/auth/signup',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
    confirm: '/auth/confirm-email',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password'
  },
  users: {
    get: '/users',
    update: '/users',
    photo: '/users/photo',
    delete: '/users/delete',
    myProfile: '/users/myProfile'
  },
  categories: {
    get: '/categories',
    getNames: '/categories/names',
    priceRange: '/price-range'
  },
  subjects: {
    get: '/subjects',
    getNames: '/subjects/names'
  },
  locations: {
    countries: '/locations/countries'
  },
  resources: {
    questions: {
      get: '/questions',
      delete: '/questions',
      post: '/questions',
      patch: '/questions'
    },
    lessons: {
      get: '/lessons',
      post: '/lessons',
      patch: '/lessons'
    },
    quizzes: {
      get: '/quizzes',
      post: '/quizzes',
      patch: '/quizzes'
    },
    attachments: {
      get: '/attachments'
    },
    resourcesCategories: {
      get: '/resources-categories',
      getNames: '/resources-categories/names',
      patch: '/resources-categories',
      post: '/resources-categories',
      delete: 'resources-categories'
    }
  }
}
