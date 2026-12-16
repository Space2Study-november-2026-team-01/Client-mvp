import { URLs } from '~/constants/request'
import { axiosClient } from '~/plugins/axiosClient'
import { LanguagesEnum, ProficiencyLevelEnum } from '~/types'

interface CreateOfferData {
  title: string
  description: string
  category: string
  subject: string
  proficiencyLevel: ProficiencyLevelEnum
  languages: LanguagesEnum[]
  price: number
}

export const OfferService = {
  createOffer: (data: CreateOfferData) =>
    axiosClient.post(URLs.offers.post, data)
}
