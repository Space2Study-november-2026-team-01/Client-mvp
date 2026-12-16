import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { vi } from 'vitest'

import PopupDialog from '~/components/popup-dialog/PopupDialog'

const closeModal = vi.fn()
const closeModalAfterDelay = vi.fn()
const setFullScreen = vi.fn()
const mockCheckConfirmation = vi.hoisted(() => vi.fn())

const props = {
  content: 'test',
  closeModal,
  closeModalAfterDelay,
  timerId: null,
  isFullScreen: true,
  setFullScreen
}

vi.mock('~/hooks/use-confirm', () => {
  return {
    default: () => ({ checkConfirmation: mockCheckConfirmation })
  }
})

describe('Popup dialog test', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockCheckConfirmation.mockResolvedValue(true)
    render(<PopupDialog {...props} />)
  })

  it('should have content text', () => {
    const content = screen.getByText(props.content)

    expect(content).toBeInTheDocument()
  })

  it('should check confirmation and close when the close button is clicked', async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Close dialog' }))

    expect(mockCheckConfirmation).toHaveBeenCalledWith({
      message: 'questions.unsavedChanges',
      title: 'titles.confirmTitle'
    })
    await waitFor(() => expect(closeModal).toHaveBeenCalled())
  })

  it('should keep the popup open when closing is not confirmed', async () => {
    mockCheckConfirmation.mockResolvedValue(false)

    fireEvent.click(screen.getByRole('button', { name: 'Close dialog' }))
    await waitFor(() => expect(mockCheckConfirmation).toHaveBeenCalled())
    expect(closeModal).not.toHaveBeenCalled()
  })

  it('should keep the popup open when clicking outside the dialog', () => {
    const outsideDialog = screen.getByRole('dialog').parentElement

    fireEvent.mouseDown(outsideDialog)
    fireEvent.click(outsideDialog)

    expect(mockCheckConfirmation).not.toHaveBeenCalled()
    expect(closeModal).not.toHaveBeenCalled()
  })
})

describe('Popup dialog test with timerId', () => {
  const propsWithTimerId = { ...props, timerId: 21 }
  beforeEach(() => {
    vi.clearAllMocks()
    mockCheckConfirmation.mockResolvedValue(true)
    render(<PopupDialog {...propsWithTimerId} />)
  })

  it('should close popup after delay', async () => {
    const popupContent = screen.getByTestId('popupContent')

    fireEvent.mouseEnter(popupContent)
    fireEvent.mouseLeave(popupContent)

    await waitFor(() => expect(closeModalAfterDelay).toHaveBeenCalled())
  })
})
