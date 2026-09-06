import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '@/components/ui/PageHero/PageHero'
import styles from './ProtocolsPage.module.css'

type ProtocolKey = 'injury' | 'absence' | 'travel' | 'emergency'

const PROTOCOLS: { key: ProtocolKey; icon: string }[] = [
  { key: 'injury', icon: '🩺' },
  { key: 'absence', icon: '📅' },
  { key: 'travel', icon: '🚌' },
  { key: 'emergency', icon: '🚨' },
]

export default function ProtocolsPage() {
  const { t } = useTranslation('protocols')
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
          <div className={styles.grid}>
            {PROTOCOLS.map(({ key, icon }) => (
              <div key={key} className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.icon}>{icon}</span>
                  <h3>{t(`${key}.title`)}</h3>
                </div>
                <ol className={styles.steps}>
                  {(t(`${key}.steps`, { returnObjects: true }) as string[]).map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
