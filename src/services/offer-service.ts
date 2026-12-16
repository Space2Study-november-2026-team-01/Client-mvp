import { AxiosResponse } from 'axios'

import { URLs } from '~/constants/request'
import { axiosClient } from '~/plugins/axiosClient'
import { GetOffersResponse } from '~/types'

export const OfferService = {
  getOffers: (params: {
    limit: number
    skip: number
  }): Promise<AxiosResponse<GetOffersResponse>> =>
    axiosClient.get(URLs.offers.get, {
      params: { ...params, status: 'active' }
    })
}
