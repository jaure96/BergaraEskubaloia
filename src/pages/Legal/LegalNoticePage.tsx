import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '@/components/ui/PageHero/PageHero'
import styles from './Legal.module.css'

export default function LegalNoticePage() {
  const { t } = useTranslation('legal')
  const { t: tc } = useTranslation('common')

  useEffect(() => {
    document.title = `${t('notice.page_title')} — ${tc('meta.site_name')}`
  }, [t, tc])

  return (
    <>
      <PageHero title={t('notice.page_title')} />
      <section className={styles.content}>
        <div className="container">
          <div className={styles.prose}>
            <p>{t('notice.content')}</p>
          </div>
        </div>
      </section>
    </>
  )
}
