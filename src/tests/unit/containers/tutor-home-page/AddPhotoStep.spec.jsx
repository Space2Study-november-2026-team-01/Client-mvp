import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor
} from '@testing-library/react'
import { vi } from 'vitest'

import AddPhotoStep from '~/containers/tutor-home-page/add-photo-step/AddPhotoStep'

const imageFile = new File(['photo'], 'profile.png', { type: 'image/png' })
const invalidFile = new File(['document'], 'document.pdf', {
  type: 'application/pdf'
})
const oversizedImageFile = new File(
  [new Uint8Array(10_000_001)],
  'large-photo.png',
  { type: 'image/png' }
)

describe('AddPhotoStep', () => {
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

  it('opens the image picker and shows a selected photo in the preview', async () => {
    render(<AddPhotoStep btnsBox={null} />)

    const fileInput = screen.getByLabelText('Upload your profile photo')
    expect(fileInput).toHaveAttribute('accept', 'image/jpeg,image/png')
    expect(fileInput).not.toHaveAttribute('multiple')
    expect(screen.queryByTestId('DoneRoundedIcon')).not.toBeInTheDocument()

    fireEvent.change(fileInput, { target: { files: [imageFile] } })

    const preview = await screen.findByAltText('Photo preview')
    expect(preview).toHaveAttribute('src', 'blob:profile-photo')
    expect(preview).toHaveStyle({ objectFit: 'contain' })
    expect(screen.getByTestId('DoneRoundedIcon')).toBeInTheDocument()
    expect(screen.getByRole('list')).toHaveStyle({ borderTopWidth: '1px' })
    expect(screen.getByAltText('Photo preview').parentElement).toHaveStyle({
      borderTopStyle: 'none'
    })
  })

  it('hides the check icon when the photo is removed', async () => {
    render(<AddPhotoStep btnsBox={null} />)
    fireEvent.change(screen.getByLabelText('Upload your profile photo'), {
      target: { files: [imageFile] }
    })

    expect(await screen.findByTestId('DoneRoundedIcon')).toBeInTheDocument()
    fireEvent.click(screen.getByTestId('delete-file'))

    expect(screen.queryByTestId('DoneRoundedIcon')).not.toBeInTheDocument()
    expect(screen.getByText('Photo Preview')).toBeInTheDocument()
  })

  it('shows a type error and rejects an invalid file selected from the picker', async () => {
    render(<AddPhotoStep btnsBox={null} />)

    fireEvent.change(screen.getByLabelText('Upload your profile photo'), {
      target: { files: [invalidFile] }
    })

    expect(
      await screen.findByText('becomeTutor.photo.typeError')
    ).toBeInTheDocument()
    expect(screen.getByText('Photo Preview')).toBeInTheDocument()
    expect(screen.queryByTestId('DoneRoundedIcon')).not.toBeInTheDocument()
  })

  it('shows a type error and rejects an invalid file dropped on the preview', async () => {
    render(<AddPhotoStep btnsBox={null} />)

    fireEvent.drop(screen.getByText('Photo Preview').parentElement, {
      dataTransfer: { files: [invalidFile] }
    })

    expect(
      await screen.findByText('becomeTutor.photo.typeError')
    ).toBeInTheDocument()
    expect(screen.getByText('Photo Preview')).toBeInTheDocument()
    expect(screen.queryByTestId('DoneRoundedIcon')).not.toBeInTheDocument()
  })

  it('shows a size error and rejects an image larger than 10 MB', async () => {
    render(<AddPhotoStep btnsBox={null} />)

    fireEvent.change(screen.getByLabelText('Upload your profile photo'), {
      target: { files: [oversizedImageFile] }
    })

    expect(
      await screen.findByText('becomeTutor.photo.fileSizeError')
    ).toBeInTheDocument()
    expect(screen.getByText('Photo Preview')).toBeInTheDocument()
    expect(screen.queryByTestId('DoneRoundedIcon')).not.toBeInTheDocument()
  })

  it('shows a dropped photo in the preview', async () => {
    render(<AddPhotoStep btnsBox={null} />)

    fireEvent.drop(screen.getByText('Photo Preview').parentElement, {
      dataTransfer: { files: [imageFile] }
    })

    expect(await screen.findByAltText('Photo preview')).toHaveAttribute(
      'src',
      'blob:profile-photo'
    )
  })

  it('releases the preview URL when the component unmounts', async () => {
    const { unmount } = render(<AddPhotoStep btnsBox={null} />)
    fireEvent.change(screen.getByLabelText('Upload your profile photo'), {
      target: { files: [imageFile] }
    })

    await screen.findByAltText('Photo preview')
    const { revokeObjectURL } = URL

    unmount()

    await waitFor(() =>
      expect(revokeObjectURL).toHaveBeenCalledWith('blob:profile-photo')
    )
  })
})
