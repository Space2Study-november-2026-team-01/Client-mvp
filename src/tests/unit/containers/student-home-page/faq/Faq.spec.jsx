import { fireEvent, render, screen, waitFor } from '@testing-library/react'

import Faq from '~/containers/student-home-page/faq/Faq'

describe('FAQ section', () => {
  beforeEach(() => {
    render(<Faq />)
  })

  it('renders all four question titles', () => {
    expect(screen.getByText('studentHomePage.faq.title')).toBeVisible()
    expect(screen.getByText('studentHomePage.faq.findTutor')).toBeVisible()
    expect(screen.getByText('studentHomePage.faq.bookLesson')).toBeVisible()
    expect(screen.getByText('studentHomePage.faq.rules')).toBeVisible()
    expect(screen.getByText('studentHomePage.faq.howPayLessons')).toBeVisible()
  })

  it('expands and collapses a question', async () => {
    const firstQuestion = screen.getByTestId('accordion-title-0')
    const firstAnswer = screen.getByTestId('accordion-description-0')

    fireEvent.click(firstQuestion)
    expect(firstAnswer).toBeVisible()

    fireEvent.click(firstQuestion)
    await waitFor(() => expect(firstAnswer).not.toBeVisible())
  })
})
