import { cleanup, fireEvent, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import UserStepsWrapper from '~/components/user-steps-wrapper/UserStepsWrapper'
import { renderWithProviders } from '~tests/test-utils'

vi.mock(
  '~/containers/tutor-home-page/general-info-step/GeneralInfoStep',
  () => ({
    default: () => <div>General info tab</div>
  })
)

vi.mock('~/containers/tutor-home-page/subjects-step/SubjectsStep', () => ({
  default: () => <div>Subjects tab</div>
}))

vi.mock('~/containers/tutor-home-page/language-step/LanguageStep', () => ({
  default: () => <div>Language tab</div>
}))

vi.mock('~/services/user-service', () => ({
  userService: {
    uploadPhoto: vi.fn(() =>
      Promise.resolve({
        data: {
          photo: 'https://res.cloudinary.com/demo/image/upload/profile.png'
        }
      })
    )
  }
}))

const photoFile = new File(['photo'], 'profile-photo.png', {
  type: 'image/png'
})

const oversizedFile = new File(
  [new Uint8Array(10_000_001)],
  'large-photo.png',
  {
    type: 'image/png'
  }
)

describe('UserStepsWrapper', () => {
  beforeEach(() => {
    vi.stubGlobal('URL', {
      createObjectURL: vi.fn(() => 'blob:profile-photo'),
      revokeObjectURL: vi.fn()
    })
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it('should render the first tab by default', () => {
    renderWithProviders(<UserStepsWrapper userRole='tutor' />)

    expect(screen.getByText('General info tab')).toBeInTheDocument()
  })

  it('should render the second tab when it is selected', async () => {
    renderWithProviders(<UserStepsWrapper userRole='tutor' />)

    await userEvent.click(screen.getByText('step.stepLabels.subjects'))

    expect(screen.getByText('Subjects tab')).toBeInTheDocument()
  })

  it('should show a size error when an oversized photo is uploaded', async () => {
    renderWithProviders(<UserStepsWrapper userRole='tutor' />)

    await userEvent.click(screen.getByText('step.stepLabels.photo'))
    fireEvent.change(screen.getByLabelText('becomeTutor.photo.button'), {
      target: { files: [oversizedFile] }
    })

    expect(
      await screen.findByText('becomeTutor.photo.fileSizeError')
    ).toBeInTheDocument()
    expect(
      screen.getByText('becomeTutor.photo.placeholder')
    ).toBeInTheDocument()
  })

  it('should show the uploaded photo scaled to the preview area', async () => {
    renderWithProviders(<UserStepsWrapper userRole='tutor' />)

    await userEvent.click(screen.getByText('step.stepLabels.photo'))
    fireEvent.change(screen.getByLabelText('becomeTutor.photo.button'), {
      target: { files: [photoFile] }
    })

    const preview = await screen.findByAltText('becomeTutor.photo.imageAlt')

    expect(preview).toHaveAttribute('src', 'blob:profile-photo')
    expect(preview).toHaveStyle({ height: '100%', objectFit: 'contain' })
  })
})
