import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '@/components/ui/PageHero/PageHero'
import styles from './Legal.module.css'

export default function CookiePolicyPage() {
  const { t } = useTranslation('legal')
  const { t: tc } = useTranslation('common')

  useEffect(() => {
    document.title = `${t('cookies.page_title')} — ${tc('meta.site_name')}`
  }, [t, tc])

  return (
    <>
      <PageHero title={t('cookies.page_title')} />
      <section className={styles.content}>
        <div className="container">
          <div className={styles.prose}>
            <p>{t('cookies.intro')}</p>
            <h2>{t('cookies.types.title')}</h2>
            <h3>{t('cookies.types.essential.title')}</h3>
            <p>{t('cookies.types.essential.body')}</p>
            <h3>{t('cookies.types.analytics.title')}</h3>
            <p>{t('cookies.types.analytics.body')}</p>
            <h2>{t('cookies.manage.title')}</h2>
            <p>{t('cookies.manage.body')}</p>
          </div>
        </div>
      </section>
    </>
  )
}
