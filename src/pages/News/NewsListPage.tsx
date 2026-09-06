import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { PageHero } from '@/components/ui/PageHero/PageHero'
import { Badge } from '@/components/ui/Badge/Badge'
import { useNews } from '@/hooks/useNews'
import { urlFor } from '@/lib/sanity'
import type { SanityNewsArticle } from '@/types/sanity'
import styles from './News.module.css'

type FilterCategory = SanityNewsArticle['category'] | 'all'

export default function NewsListPage() {
  const { t } = useTranslation('news')
  const { t: tc } = useTranslation('common')
  const [filter, setFilter] = useState<FilterCategory>('all')
  const { data: articles, loading, error } = useNews()

  const { i18n } = useTranslation()
  const lang = i18n.language === 'es' ? 'es' : 'eu'

  useEffect(() => {
    document.title = `${t('page_title')} — ${tc('meta.site_name')}`
  }, [t, tc])

  const filtered = filter === 'all' ? articles : articles.filter((a) => a.category === filter)
  const categories: FilterCategory[] = ['all', 'club', 'match', 'event']

  return (
    <>
      <PageHero title={t('page_title')} subtitle={t('page_subtitle')} />

      <section className={styles.listSection}>
        <div className="container">
          <div className={styles.filters}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`${styles.filterBtn} ${filter === cat ? styles.filterActive : ''}`}
                onClick={() => setFilter(cat)}
              >
                {t(`categories.${cat}`)}
              </button>
            ))}
          </div>

          {loading ? (
            <p className={styles.empty}>{tc('loading')}</p>
          ) : error ? (
            <p className={styles.empty}>{tc('error')}</p>
          ) : filtered.length === 0 ? (
            <p className={styles.empty}>{t('empty')}</p>
          ) : (
            <div className={styles.grid}>
              {filtered.map((article) => {
                const title = lang === 'es' ? article.title_es : article.title_eu
                const excerpt = lang === 'es' ? article.excerpt_es : article.excerpt_eu
                const date = new Date(article.publishedAt).toLocaleDateString(lang === 'es' ? 'es-ES' : 'eu')
                return (
                  <Link key={article._id} to={`/news/${article.slug.current}`} className={styles.card}>
                    {article.mainImage ? (
                      <img
                        src={urlFor(article.mainImage).width(600).height(338).auto('format').url()}
                        alt={title}
                        className={styles.cardImg}
                        loading="lazy"
                      />
                    ) : (
                      <div className={`${styles.cardImg} ${styles.imgPlaceholder}`} aria-hidden="true" />
                    )}
                    <div className={styles.cardBody}>
                      <div className={styles.cardMeta}>
                        <Badge variant="neutral">{t(`categories.${article.category}`)}</Badge>
                        <span className={styles.date}>{date}</span>
                      </div>
                      <h3>{title}</h3>
                      <p>{excerpt}</p>
                      <span className={styles.readMore}>{t('article.read_more')} →</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
