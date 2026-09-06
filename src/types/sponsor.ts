export type SponsorTier = 'gold' | 'silver' | 'bronze'

export interface Sponsor {
  id: string
  name: string
  url: string
  tier: SponsorTier
  description?: string
}
