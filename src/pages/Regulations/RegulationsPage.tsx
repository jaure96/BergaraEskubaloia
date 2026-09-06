import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '@/components/ui/PageHero/PageHero'
import styles from './RegulationsPage.module.css'

type Section = { key: 'general' | 'conduct' | 'training' | 'equipment'; icon: string }

const SECTIONS: Section[] = [
  { key: 'general', icon: '📋' },
  { key: 'conduct', icon: '🤝' },
  { key: 'training', icon: '🏃' },
  { key: 'equipment', icon: '👕' },
]

export default function RegulationsPage() {
  const { t } = useTranslation('regulations')
  const { t: tc } = useTranslation('common')

  useEffect(() => {
    document.title = `${t('page_title')} — ${tc('meta.site_name')}`
  }, [t, tc])

  return (
    <>
      <PageHero title={t('page_title')} subtitle={t('page_subtitle')} />

      <section className={styles.content}>
        <div className="container">
          <p className={styles.intro}>{t('intro')}</p>
          <div className={styles.sections}>
            {SECTIONS.map(({ key, icon }) => (
              <details key={key} className={styles.accordion}>
                <summary className={styles.summary}>
                  <span className={styles.summaryIcon}>{icon}</span>
                  <span>{t(`${key}.title`)}</span>
                  <span className={styles.chevron}>▼</span>
                </summary>
                <ul className={styles.list}>
                  {(t(`${key}.items`, { returnObjects: true }) as string[]).map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
