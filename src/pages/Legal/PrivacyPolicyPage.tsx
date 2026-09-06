import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '@/components/ui/PageHero/PageHero'
import styles from './Legal.module.css'

export default function PrivacyPolicyPage() {
  const { t } = useTranslation('legal')
  const { t: tc } = useTranslation('common')

  useEffect(() => {
    document.title = `${t('privacy.page_title')} — ${tc('meta.site_name')}`
  }, [t, tc])

  return (
    <>
      <PageHero title={t('privacy.page_title')} />
      <section className={styles.content}>
        <div className="container">
          <div className={styles.prose}>
            <p>{t('privacy.intro')}</p>
            <h2>{t('privacy.data_collected.title')}</h2>
            <p>{t('privacy.data_collected.body')}</p>
            <h2>{t('privacy.data_use.title')}</h2>
            <p>{t('privacy.data_use.body')}</p>
            <h2>{t('privacy.rights.title')}</h2>
            <p>{t('privacy.rights.body')}</p>
          </div>
        </div>
      </section>
    </>
  )
}
