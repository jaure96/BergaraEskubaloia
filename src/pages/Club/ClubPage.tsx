import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '@/components/ui/PageHero/PageHero'
import { PlaceholderImage } from '@/components/ui/PlaceholderImage/PlaceholderImage'
import styles from './ClubPage.module.css'

export default function ClubPage() {
  const { t } = useTranslation('club')
  const { t: tc } = useTranslation('common')

  useEffect(() => {
    document.title = `${t('page_title')} — ${tc('meta.site_name')}`
  }, [t, tc])

  const values = ['respect', 'teamwork', 'effort', 'inclusion'] as const

  return (
    <>
      <PageHero title={t('page_title')} subtitle={t('page_subtitle')} />

      <section className={styles.history}>
        <div className={`container ${styles.historyInner}`}>
          <div className={styles.historyText}>
            <h2>{t('history.title')}</h2>
            <p>{t('history.body1')}</p>
            <p>{t('history.body2')}</p>
            <p>{t('history.body3')}</p>
          </div>
          <PlaceholderImage label="Historia" aspectRatio="3/4" className={styles.historyImage} />
        </div>
      </section>

      <section className={styles.mission}>
        <div className="container">
          <div className={styles.missionCard}>
            <h2>{t('mission.title')}</h2>
            <p>{t('mission.body')}</p>
          </div>
        </div>
      </section>

      <section className={styles.values}>
        <div className="container">
          <h2 className={styles.valuesTitle}>{t('values.title')}</h2>
          <div className={styles.valuesGrid}>
            {values.map((key) => (
              <div key={key} className={styles.valueCard}>
                <h3>{t(`values.${key}.title`)}</h3>
                <p>{t(`values.${key}.body`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.staff}>
        <div className="container">
          <h2 className={styles.staffTitle}>{t('staff.title')}</h2>
          <p className={styles.staffSubtitle}>{t('staff.subtitle')}</p>
          <div className={styles.staffGrid}>
            {[t('staff.president'), t('staff.coach'), t('staff.manager')].map((role) => (
              <div key={role} className={styles.staffCard}>
                <PlaceholderImage aspectRatio="1/1" className={styles.staffPhoto} />
                <h4>{t('staff.placeholder_name')}</h4>
                <p>{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
