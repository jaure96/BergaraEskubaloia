import type { SanityImageSource } from '@sanity/image-url'
import type { PortableTextBlock } from '@portabletext/react'

export type { SanityImageSource }

export interface SanityNewsArticle {
  _id: string
  slug: { current: string }
  title_eu: string
  title_es: string
  excerpt_eu: string
  excerpt_es: string
  body_eu: PortableTextBlock[]
  body_es: PortableTextBlock[]
  mainImage: SanityImageSource
  category: 'club' | 'match' | 'event'
  publishedAt: string
}

export interface SanityGalleryItem {
  _id: string
  image: SanityImageSource
  label: string
  category: 'teams' | 'matches' | 'training' | 'events'
}

export interface SanitySponsor {
  _id: string
  name: string
  logo: SanityImageSource
  url: string
  tier: 'gold' | 'silver' | 'bronze'
  description_eu?: string
  description_es?: string
}

export interface SanityMatchFixture {
  _id: string
  homeTeam: string
  awayTeam: string
  date: string
  time: string
  venue: string
  isHome: boolean
  teamCategory: string
}
