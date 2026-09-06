import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useParams, Link, Navigate } from 'react-router-dom'
import { PortableText } from '@portabletext/react'
import { PageHero } from '@/components/ui/PageHero/PageHero'
import { Badge } from '@/components/ui/Badge/Badge'
import { useNewsDetail } from '@/hooks/useNews'
import { urlFor } from '@/lib/sanity'
import styles from './News.module.css'

export default function NewsDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { t } = useTranslation('news')
  const { t: tc } = useTranslation('common')
  const { i18n } = useTranslation()
  const lang = i18n.language === 'es' ? 'es' : 'eu'

  const { article, loading, error } = useNewsDetail(slug)

  const title = article ? (lang === 'es' ? article.title_es : article.title_eu) : ''
  const body = article ? (lang === 'es' ? article.body_es : article.body_eu) : []
  const date = article ? new Date(article.publishedAt).toLocaleDateString(lang === 'es' ? 'es-ES' : 'eu') : ''

  useEffect(() => {
    if (title) {
      document.title = `${title} — ${tc('meta.site_name')}`
    }
  }, [title, tc])

  if (loading) {
    return (
      <>
        <PageHero title="..." />
        <section className={styles.detailSection}>
          <div className="container">
            <p className={styles.empty}>{tc('loading')}</p>
          </div>
        </section>
      </>
    )
  }

  if (error || (!loading && !article)) return <Navigate to="/news" replace />

  return (
    <>
      <PageHero title={title} />

      <section className={styles.detailSection}>
        <div className="container">
          <div className={styles.articleMeta}>
            {article && <Badge variant="neutral">{t(`categories.${article.category}`)}</Badge>}
            <span className={styles.date}>{t('article.published')}: {date}</span>
          </div>
          {article?.mainImage && (
            <img
              src={urlFor(article.mainImage).width(1200).height(514).auto('format').url()}
              alt={title}
              className={styles.articleImage}
              loading="lazy"
            />
          )}
          <div className={styles.articleBody}>
            <PortableText value={body} />
          </div>
          <Link to="/news" className={styles.backLink}>← {t('article.back')}</Link>
        </div>
      </section>
    </>
  )
}
