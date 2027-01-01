import { lazy } from 'react'
import { Route } from 'react-router-dom'

import { authRoutes } from '~/router/constants/authRoutes'
import {
  categories,
  subjects,
  myProfile,
  myResources,
  userProfile,
  newQuestion,
  editQuestion,
  editQuiz,
  findOffers,
  quizzes
} from '~/router/constants/crumbs'
import PrivateRoute from '~/router/helpers/PrivateRoute'
import { UserRoleEnum } from '~/types'
import { userProfileLoader } from '../constants/loaders'

const Categories = lazy(() => import('~/pages/categories/Categories'))
const Subjects = lazy(() => import('~/pages/subjects/Subjects'))
const FindOffers = lazy(() => import('~/pages/find-offers/FindOffers'))
const TutorProfile = lazy(() => import('~/pages/tutor-profile/TutorProfile'))
const MyResources = lazy(() => import('~/pages/my-resources/MyResources'))
const QuizzesContainer = lazy(
  () => import('~/containers/my-resources/quizzes-container/QuizzesContainer')
)
const CreateOrEditQuiz = lazy(
  () => import('~/pages/create-or-edit-quiz/CreateOrEditQuiz')
)
const CreateOrEditQuestion = lazy(
  () => import('~/pages/create-or-edit-question/CreateOrEditQuestion')
)

export const authRouter = (
  <Route
    element={<PrivateRoute role={[UserRoleEnum.Student, UserRoleEnum.Tutor]} />}
  >
    <Route
      element={<Categories />}
      handle={{ crumb: categories }}
      path={authRoutes.categories.route}
    />
    <Route
      element={<Subjects />}
      handle={{ crumb: [categories, subjects] }}
      path={authRoutes.subjects.route}
    />
    <Route
      element={<FindOffers />}
      handle={{ crumb: findOffers }}
      path={authRoutes.findOffers.route}
    />
    <Route
      element={<TutorProfile />}
      handle={{ crumb: userProfile }}
      loader={userProfileLoader}
      path={authRoutes.userProfile.route}
    />
    <Route
      element={<TutorProfile />}
      handle={{ crumb: myProfile }}
      path={authRoutes.accountMenu.myProfile.route}
    />
    <Route
      element={<MyResources />}
      handle={{ crumb: myResources }}
      path={authRoutes.myResources.root.route}
    />
    <Route
      element={<QuizzesContainer />}
      handle={{ crumb: [myResources, quizzes] }}
      path={authRoutes.myResources.quizzes.route}
    />
    <Route
      element={<CreateOrEditQuiz />}
      handle={{ crumb: [myResources, editQuiz] }}
      path={authRoutes.myResources.editQuiz.route}
    />
    <Route
      element={<CreateOrEditQuestion />}
      handle={{ crumb: [myResources, newQuestion] }}
      path={authRoutes.myResources.newQuestion.route}
    />
    <Route
      element={<CreateOrEditQuestion />}
      handle={{ crumb: [myResources, editQuestion] }}
      path={authRoutes.myResources.editQuestion.route}
    />
  </Route>
)
