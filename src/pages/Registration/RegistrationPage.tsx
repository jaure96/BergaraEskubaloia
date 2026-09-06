import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '@/components/ui/PageHero/PageHero'
import { Button } from '@/components/ui/Button/Button'
import { TEAMS } from '@/data/teams'
import styles from './RegistrationPage.module.css'

export default function RegistrationPage() {
  const { t } = useTranslation('registration')
  const { t: tt } = useTranslation('teams')
  const { t: tc } = useTranslation('common')

  useEffect(() => {
    document.title = `${t('page_title')} — ${tc('meta.site_name')}`
  }, [t, tc])

  const steps = ['step1', 'step2', 'step3', 'step4'] as const

  return (
    <>
      <PageHero title={t('page_title')} subtitle={t('page_subtitle')} />

      <section className={styles.whoSection}>
        <div className="container">
          <div className={styles.whoCard}>
            <h2>{t('who.title')}</h2>
            <p>{t('who.body')}</p>
          </div>
        </div>
      </section>

      <section className={styles.processSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>{t('process.title')}</h2>
          <div className={styles.steps}>
            {steps.map((step, i) => (
              <div key={step} className={styles.step}>
                <div className={styles.stepNumber}>{i + 1}</div>
                <div className={styles.stepContent}>
                  <h3>{t(`process.${step}.title`)}</h3>
                  <p>{t(`process.${step}.body`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.categoriesSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>{t('categories.title')}</h2>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{t('categories.name')}</th>
                  <th>{t('categories.ages')}</th>
                </tr>
              </thead>
              <tbody>
                {TEAMS.map((team) => (
                  <tr key={team.id}>
                    <td>{tt(`categories.${team.category}`)}</td>
                    <td>{tt(`ages.${team.category}`)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.cta}>
            <h2>{t('contact_cta.title')}</h2>
            <p>{t('contact_cta.body')}</p>
            <Button to="/contact" size="lg">{t('contact_cta.cta')}</Button>
          </div>
        </div>
      </section>
    </>
  )
}
