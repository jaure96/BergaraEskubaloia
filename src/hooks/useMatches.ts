import { useSanity } from './useSanity'
import type { SanityMatchFixture } from '@/types/sanity'

const MATCHES_QUERY = `*[_type == "matchFixture"] | order(date asc) {
  _id, homeTeam, awayTeam, date, time, venue, isHome, teamCategory
}`

export const useMatches = () => useSanity<SanityMatchFixture>(MATCHES_QUERY)
