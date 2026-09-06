import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import styles from './Footer.module.css'

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <img src="/logo.png" alt="Bergara Eskubaloia" className={styles.logoImg} />
          <p className={styles.tagline}>{t('footer.tagline')}</p>
        </div>

        <div className={styles.links}>
          <div className={styles.group}>
            <h4 className={styles.groupTitle}>{t('nav.home')}</h4>
            <Link to="/club">{t('nav.club')}</Link>
            <Link to="/teams">{t('nav.teams')}</Link>
            <Link to="/registration">{t('nav.registration')}</Link>
            <Link to="/sponsors">{t('nav.sponsors')}</Link>
          </div>
          <div className={styles.group}>
            <h4 className={styles.groupTitle}>{t('nav.news')}</h4>
            <Link to="/news">{t('nav.news')}</Link>
            <Link to="/matches">{t('nav.matches')}</Link>
            <Link to="/gallery">{t('nav.gallery')}</Link>
            <Link to="/suggestions">{t('nav.suggestions')}</Link>
          </div>
          <div className={styles.group}>
            <h4 className={styles.groupTitle}>{t('nav.contact')}</h4>
            <Link to="/contact">{t('nav.contact')}</Link>
            <Link to="/regulations">{t('nav.regulations')}</Link>
            <Link to="/protocols">{t('nav.protocols')}</Link>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <span>© {year} Bergara Eskubaloia — {t('footer.rights')}</span>
          <div className={styles.legal}>
            <Link to="/legal-notice">{t('footer.legal_notice')}</Link>
            <Link to="/privacy-policy">{t('footer.privacy')}</Link>
            <Link to="/cookie-policy">{t('footer.cookies')}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
