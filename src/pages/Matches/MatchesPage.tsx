import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '@/components/ui/PageHero/PageHero'
import { useMatches } from '@/hooks/useMatches'
import styles from './MatchesPage.module.css'

export default function MatchesPage() {
  const { t } = useTranslation('matches')
  const { t: tc } = useTranslation('common')
  const { data: matches, loading, error } = useMatches()

  useEffect(() => {
    document.title = `${t('page_title')} — ${tc('meta.site_name')}`
  }, [t, tc])

  return (
    <>
      <PageHero title={t('page_title')} subtitle={t('page_subtitle')} />

      <section className={styles.matchesSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>{t('upcoming.title')}</h2>

          {loading ? (
            <p className={styles.empty}>{tc('loading')}</p>
          ) : error ? (
            <p className={styles.empty}>{tc('error')}</p>
          ) : matches.length === 0 ? (
            <p className={styles.empty}>{t('upcoming.empty')}</p>
          ) : (
            <div className={styles.matchList}>
              {matches.map((match) => (
                <div key={match._id} className={`${styles.matchCard} ${match.isHome ? styles.home : styles.away}`}>
                  <div className={styles.matchDate}>
                    <span className={styles.dateLabel}>{match.date}</span>
                    <span className={styles.timeLabel}>{match.time}</span>
                  </div>
                  <div className={styles.matchTeams}>
                    <span className={`${styles.team} ${match.isHome ? styles.myTeam : ''}`}>{match.homeTeam}</span>
                    <span className={styles.vs}>{t('upcoming.vs')}</span>
                    <span className={`${styles.team} ${!match.isHome ? styles.myTeam : ''}`}>{match.awayTeam}</span>
                  </div>
                  <div className={styles.matchInfo}>
                    <span className={match.isHome ? styles.homeTag : styles.awayTag}>
                      {match.isHome ? t('upcoming.home') : t('upcoming.away')}
                    </span>
                    <span className={styles.venue}>📍 {match.venue}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className={styles.socialSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>{t('social.title')}</h2>
          <p className={styles.socialSubtitle}>{t('social.subtitle')}</p>
          <div className={styles.embedPlaceholder}>
            <span>📸 Instagram feed</span>
            <a href="https://instagram.com/bergaraeskubaloia" target="_blank" rel="noopener noreferrer" className={styles.followLink}>
              {t('social.follow_cta')}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
