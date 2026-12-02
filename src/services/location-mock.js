export const countries = [
  { iso2: 'UA', name: 'Ukraine' },
  { iso2: 'PL', name: 'Poland' },
  { iso2: 'DE', name: 'Germany' }
]

export const cities = {
  UA: ['Kyiv', 'Lviv', 'Odesa', 'Kharkiv', 'Dnipro'],
  PL: ['Warsaw', 'Krakow', 'Wroclaw', 'Gdansk'],
  DE: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt']
}

export const getCitiesByCountry = (countryCode) => cities[countryCode] || []
