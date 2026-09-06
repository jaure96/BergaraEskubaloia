import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '@/components/ui/PageHero/PageHero'
import { useGallery } from '@/hooks/useGallery'
import { urlFor } from '@/lib/sanity'
import type { SanityGalleryItem } from '@/types/sanity'
import styles from './GalleryPage.module.css'

type FilterCategory = SanityGalleryItem['category'] | 'all'

export default function GalleryPage() {
  const { t } = useTranslation('gallery')
  const { t: tc } = useTranslation('common')
  const [filter, setFilter] = useState<FilterCategory>('all')
  const { data: items, loading, error } = useGallery()

  useEffect(() => {
    document.title = `${t('page_title')} — ${tc('meta.site_name')}`
  }, [t, tc])

  const filtered = filter === 'all' ? items : items.filter((i) => i.category === filter)
  const categories: FilterCategory[] = ['all', 'teams', 'matches', 'training', 'events']

  return (
    <>
      <PageHero title={t('page_title')} subtitle={t('page_subtitle')} />

      <section className={styles.gallerySection}>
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
              {filtered.map((item) => (
                <div key={item._id} className={styles.item}>
                  <img
                    src={urlFor(item.image).width(600).auto('format').url()}
                    alt={item.label ?? ''}
                    className={styles.itemImg}
                    loading="lazy"
                  />
                  {item.label && <span className={styles.itemLabel}>{item.label}</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className={styles.videosSection}>
        <div className="container">
          <h2 className={styles.videosTitle}>{t('videos.title')}</h2>
          <p className={styles.videosSubtitle}>{t('videos.subtitle')}</p>
          <div className={styles.videoPlaceholder}>
            <span>▶ YouTube / Instagram Videos</span>
          </div>
        </div>
      </section>
    </>
  )
}
