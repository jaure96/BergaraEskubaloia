import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import styles from './QuickLinks.module.css'

const LINKS = [
  { key: 'teams', to: '/teams', icon: '🏐' },
  { key: 'registration', to: '/registration', icon: '📋' },
  { key: 'matches', to: '/matches', icon: '🏆' },
  { key: 'contact', to: '/contact', icon: '📞' },
] as const

export function QuickLinks() {
  const { t } = useTranslation('home')

  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>{t('quicklinks.title')}</h2>
        <div className={styles.grid}>
          {LINKS.map(({ key, to, icon }) => (
            <Link key={key} to={to} className={styles.card}>
              <span className={styles.icon}>{icon}</span>
              <h3 className={styles.cardTitle}>{t(`quicklinks.${key}.label`)}</h3>
              <p className={styles.cardDesc}>{t(`quicklinks.${key}.desc`)}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
