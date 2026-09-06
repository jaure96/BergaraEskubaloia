import { useSanity } from './useSanity'
import type { SanitySponsor } from '@/types/sanity'

const SPONSORS_QUERY = `*[_type == "sponsor"] | order(order asc) {
  _id, name, logo, url, tier, description_eu, description_es
}`

export const useSponsors = () => useSanity<SanitySponsor>(SPONSORS_QUERY)
