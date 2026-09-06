import { useSanity } from './useSanity'
import type { SanityNewsArticle } from '@/types/sanity'

const NEWS_LIST_QUERY = `*[_type == "newsArticle"] | order(publishedAt desc) {
  _id, slug, title_eu, title_es, excerpt_eu, excerpt_es, mainImage, category, publishedAt
}`

export const useNews = () => useSanity<SanityNewsArticle>(NEWS_LIST_QUERY)

const NEWS_DETAIL_QUERY = (slug: string) =>
  `*[_type == "newsArticle" && slug.current == "${slug}"] {
    _id, slug, title_eu, title_es, excerpt_eu, excerpt_es, body_eu, body_es, mainImage, category, publishedAt
  }`

export function useNewsDetail(slug: string | undefined) {
  const query = slug ? NEWS_DETAIL_QUERY(slug) : ''
  const { data, loading, error } = useSanity<SanityNewsArticle>(query)
  return { article: data[0] ?? null, loading, error }
}
