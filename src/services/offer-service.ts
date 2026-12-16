import { AxiosResponse } from 'axios'

import { URLs } from '~/constants/request'
import { axiosClient } from '~/plugins/axiosClient'
import { GetOffersResponse, Offer } from '~/types'

export const OfferService = {
  getOffers: (params: {
    authorRole: Offer['authorRole']
    limit: number
    skip: number
  }): Promise<AxiosResponse<GetOffersResponse>> =>
    axiosClient.get(URLs.offers.get, {
      params: { ...params, status: 'active' }
    })
}
