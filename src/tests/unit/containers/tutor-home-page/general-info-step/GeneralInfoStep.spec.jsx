import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import StepWrapper from '~/components/step-wrapper/StepWrapper'
import {
  initialValues,
  tutorStepLabels
} from '~/components/user-steps-wrapper/constants'
import { StepProvider } from '~/context/step-context'
import GeneralInfoStep from '~/containers/tutor-home-page/general-info-step/GeneralInfoStep'
import { SUMMARY_MAX } from '~/containers/tutor-home-page/general-info-step/general-info-validation'
import { locationService } from '~/services/location-service'
import { renderWithProviders } from '~tests/test-utils'

vi.mock('~/services/location-service', () => ({
  locationService: {
    getCountries: vi.fn(),
    getCities: vi.fn()
  }
}))

const countries = [{ id: 1, name: 'Ukraine', iso2: 'UA' }]
const cities = [{ id: 10, name: 'Kyiv' }]

const StepMarker = ({ marker }) => <div>{marker}</div>

const renderStep = () => {
  renderWithProviders(
    <StepProvider initialValues={initialValues} stepLabels={tutorStepLabels}>
      <StepWrapper steps={tutorStepLabels}>
        {[
          <GeneralInfoStep key='general' />,
          <StepMarker key='subjects' marker='subjects-marker' />,
          <StepMarker key='language' marker='language-marker' />,
          <StepMarker key='photo' marker='photo-marker' />
        ]}
      </StepWrapper>
    </StepProvider>
  )
}

describe('GeneralInfoStep', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    locationService.getCountries.mockResolvedValue({ data: countries })
    locationService.getCities.mockResolvedValue({ data: cities })
  })

  it('shows an error when the first name is cleared', async () => {
    const user = userEvent.setup()
    renderStep()

    const firstName = screen.getByRole('textbox', { name: /firstName/i })
    await user.type(firstName, 'Anna')
    await user.clear(firstName)

    expect(
      screen.getByText('common.errorMessages.emptyField')
    ).toBeInTheDocument()
    expect(screen.queryByText('subjects-marker')).not.toBeInTheDocument()
  })

  it('shows an error for a non-alphabetic name and blocks Next', async () => {
    const user = userEvent.setup()
    renderStep()

    await user.type(
      screen.getByRole('textbox', { name: /firstName/i }),
      'Anna2'
    )
    await user.click(screen.getByRole('button', { name: /Next/i }))

    expect(
      screen.getByText('common.errorMessages.nameAlphabeticOnly')
    ).toBeInTheDocument()
    expect(screen.queryByText('subjects-marker')).not.toBeInTheDocument()
  })

  it('loads countries and cities on focus and stops the summary at 100 characters', async () => {
    const user = userEvent.setup()
    renderStep()

    await user.type(screen.getByRole('textbox', { name: /firstName/i }), 'Anna')
    await user.type(
      screen.getByRole('textbox', { name: /lastName/i }),
      'Shevchenko'
    )

    const country = screen.getByRole('combobox', { name: /country/i })
    await user.click(country)

    expect(
      await screen.findByRole('option', { name: 'Ukraine' })
    ).toBeInTheDocument()
    expect(locationService.getCountries).toHaveBeenCalled()
    await user.click(screen.getByRole('option', { name: 'Ukraine' }))

    const city = screen.getByRole('combobox', { name: /city/i })
    expect(city).toBeEnabled()
    await user.click(city)

    expect(
      await screen.findByRole('option', { name: 'Kyiv' })
    ).toBeInTheDocument()
    await waitFor(() => {
      expect(locationService.getCities).toHaveBeenCalledWith('UA')
    })
    await user.click(screen.getByRole('option', { name: 'Kyiv' }))

    const summary = screen.getByRole('textbox', { name: /textFieldLabel/i })
    await user.click(summary)
    await user.paste('x'.repeat(SUMMARY_MAX + 25))

    expect(summary).toHaveValue('x'.repeat(SUMMARY_MAX))
    expect(
      screen.getByText(`${SUMMARY_MAX}/${SUMMARY_MAX}`)
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Next/i }))

    expect(screen.getByText('subjects-marker')).toBeInTheDocument()
  }, 45000)

  it('finds a country and a city by the Ukrainian or English name', async () => {
    const user = userEvent.setup()
    locationService.getCountries.mockResolvedValue({
      data: [
        { id: 1, name: 'Ukraine', nameUk: 'Україна', iso2: 'UA' },
        { id: 2, name: 'Poland', nameUk: 'Польща', iso2: 'PL' }
      ]
    })
    locationService.getCities.mockResolvedValue({
      data: [
        { id: 10, name: 'Kyiv', nameUk: 'Київ' },
        { id: 11, name: 'Lviv', nameUk: 'Львів' }
      ]
    })
    renderStep()

    const country = screen.getByRole('combobox', { name: /country/i })
    await user.click(country)
    await user.type(country, 'Україна')

    expect(
      await screen.findByRole('option', { name: 'Ukraine (Україна)' })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('option', { name: 'Poland (Польща)' })
    ).not.toBeInTheDocument()
    await user.click(screen.getByRole('option', { name: 'Ukraine (Україна)' }))

    const city = screen.getByRole('combobox', { name: /city/i })
    await user.click(city)
    await user.type(city, 'Київ')

    expect(
      await screen.findByRole('option', { name: 'Kyiv (Київ)' })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('option', { name: 'Lviv (Львів)' })
    ).not.toBeInTheDocument()
  }, 45000)

  it('does not request cities until a country is chosen', () => {
    renderStep()

    expect(screen.getByRole('combobox', { name: /city/i })).toBeDisabled()
    expect(locationService.getCities).not.toHaveBeenCalled()
    expect(locationService.getCountries).not.toHaveBeenCalled()
  })
})
