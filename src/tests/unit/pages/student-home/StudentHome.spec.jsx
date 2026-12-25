import { screen, waitFor } from '@testing-library/react'

import StudentHome from '~/pages/student-home/StudentHome'

import { renderWithProviders } from '~tests/test-utils'

const userId = '63f5d0ebb'

const secondLoginState = {
  appMain: { isFirstLogin: false, userRole: 'student', userId }
}

describe('StudentsHome component', () => {
  it('renders the how it works steps and links to all offers', () => {
    renderWithProviders(<StudentHome />, {
      preloadedState: secondLoginState
    })

    expect(
      screen.getByText('studentHomePage.howItWorks.selectATutor.title')
    ).toBeInTheDocument()
    expect(
      screen.getByText('studentHomePage.howItWorks.sendRequest.title')
    ).toBeInTheDocument()
    expect(
      screen.getByText('studentHomePage.howItWorks.startLearning.title')
    ).toBeInTheDocument()
    expect(
      screen.getByText('studentHomePage.howItWorks.writeFeedback.title')
    ).toBeInTheDocument()
    const offerLinks = screen.getAllByRole('link', {
      name: 'studentHomePage.findTutorBlock.button'
    })
    expect(
      offerLinks.some(
        (link) =>
          link.getAttribute('href') === '/categories/subjects/find-offers'
      )
    ).toBe(true)
  })

  it('should not render modal when logging in for the second time', () => {
    renderWithProviders(<StudentHome />, {
      preloadedState: secondLoginState
    })

    const firstStepTitle = screen.queryByText(/becomeTutor.generalInfo.title/i)
    const studentHomePage = screen.getByTestId('studentHome')

    waitFor(() => {
      expect(firstStepTitle).not.toBeInTheDocument()
      expect(studentHomePage).toBeInTheDocument()
    })
  })
})
