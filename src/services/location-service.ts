import { AxiosResponse } from 'axios'

import { axiosClient } from '~/plugins/axiosClient'
import { URLs } from '~/constants/request'

export interface LocationCountry {
  id: number
  name: string
  nameUk?: string
  iso2: string
}

export interface LocationCity {
  id: number
  name: string
  nameUk?: string
}

export const locationService = {
  getCountries: (): Promise<AxiosResponse<LocationCountry[]>> => {
    return axiosClient.get(URLs.locations.countries)
  },
  getCities: (countryCode: string): Promise<AxiosResponse<LocationCity[]>> => {
    return axiosClient.get(`${URLs.locations.countries}/${countryCode}/cities`)
  }
}
