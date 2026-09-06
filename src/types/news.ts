export type NewsCategory = 'club' | 'match' | 'event'

export interface NewsArticle {
  slug: string
  titleKey: string
  excerptKey: string
  bodyKey: string
  date: string
  category: NewsCategory
}
