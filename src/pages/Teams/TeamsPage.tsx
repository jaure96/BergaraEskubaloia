import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '@/components/ui/PageHero/PageHero'
import { PlaceholderImage } from '@/components/ui/PlaceholderImage/PlaceholderImage'
import { Badge } from '@/components/ui/Badge/Badge'
import { Button } from '@/components/ui/Button/Button'
import { TEAMS } from '@/data/teams'
import styles from './TeamsPage.module.css'

export default function TeamsPage() {
  const { t } = useTranslation('teams')
  const { t: tc } = useTranslation('common')

  useEffect(() => {
    document.title = `${t('page_title')} — ${tc('meta.site_name')}`
  }, [t, tc])

  return (
    <>
      <PageHero title={t('page_title')} subtitle={t('page_subtitle')} />

      <section className={styles.teamsSection}>
        <div className="container">
          <div className={styles.grid}>
            {TEAMS.map((team) => (
              <div key={team.id} className={styles.card}>
                <PlaceholderImage aspectRatio="16/9" label={t(`categories.${team.category}`)} />
                <div className={styles.cardBody}>
                  <div className={styles.cardHeader}>
                    <h3 className={styles.cardTitle}>{t(`categories.${team.category}`)}</h3>
                    <Badge variant="secondary">{t(`ages.${team.category}`)}</Badge>
                  </div>
                  <dl className={styles.details}>
                    <div className={styles.detail}>
                      <dt>{t('card.coach')}</dt>
                      <dd>{team.coachName}</dd>
                    </div>
                    <div className={styles.detail}>
                      <dt>{t('card.players')}</dt>
                      <dd>{team.playerCount}</dd>
                    </div>
                    <div className={styles.detail}>
                      <dt>{t('card.schedule')}</dt>
                      <dd>{team.trainingDays} · {team.trainingTime}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.cta}>
            <h2>{t('join_cta.title')}</h2>
            <p>{t('join_cta.body')}</p>
            <Button to="/registration" size="lg">{t('join_cta.cta')}</Button>
          </div>
        </div>
      </section>
    </>
  )
}
