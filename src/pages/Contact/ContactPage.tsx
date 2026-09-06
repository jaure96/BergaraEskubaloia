import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '@/components/ui/PageHero/PageHero'
import { ContactForm } from '@/components/ui/ContactForm/ContactForm'
import styles from './ContactPage.module.css'

export default function ContactPage() {
  const { t } = useTranslation('contact')
  const { t: tc } = useTranslation('common')

  useEffect(() => {
    document.title = `${t('page_title')} — ${tc('meta.site_name')}`
  }, [t, tc])

  return (
    <>
      <PageHero title={t('page_title')} subtitle={t('page_subtitle')} />

      <section className={styles.content}>
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.formSection}>
              <h2>{t('form.title')}</h2>
              <ContactForm />
            </div>

            <div className={styles.infoSection}>
              <h2>{t('info.title')}</h2>
              <dl className={styles.infoList}>
                <div className={styles.infoItem}>
                  <dt>📍 {t('info.address')}</dt>
                  <dd>{t('info.address_value')}</dd>
                </div>
                <div className={styles.infoItem}>
                  <dt>📧 {t('info.email')}</dt>
                  <dd><a href="mailto:info@bergaraeskubaloia.eus">info@bergaraeskubaloia.eus</a></dd>
                </div>
                <div className={styles.infoItem}>
                  <dt>📸 {t('info.instagram')}</dt>
                  <dd><a href="https://instagram.com/bergaraeskubaloia" target="_blank" rel="noopener noreferrer">@bergaraeskubaloia</a></dd>
                </div>
                <div className={styles.infoItem}>
                  <dt>💬 {t('info.whatsapp')}</dt>
                  <dd>
                    <a href="https://wa.me/34600000000" target="_blank" rel="noopener noreferrer">
                      {t('info.whatsapp_cta')}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className={styles.mapPlaceholder}>
                <span>📍 Bergara, Gipuzkoa</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
