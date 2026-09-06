import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher'
import styles from './Header.module.css'

const NAV_LINKS = [
  { to: '/', key: 'home', end: true },
  { to: '/club', key: 'club', end: false },
  { to: '/teams', key: 'teams', end: false },
  { to: '/registration', key: 'registration', end: false },
  { to: '/news', key: 'news', end: false },
  { to: '/matches', key: 'matches', end: false },
  { to: '/gallery', key: 'gallery', end: false },
  { to: '/contact', key: 'contact', end: false },
] as const

export function Header() {
  const { t } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} onClick={closeMenu}>
          <img src="/logo.png" alt="Bergara Eskubaloia" className={styles.logoImg} />
        </Link>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`} aria-label="main navigation">
          {NAV_LINKS.map(({ to, key, end }) => (
            <NavLink
              key={key}
              to={to}
              end={end}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
              onClick={closeMenu}
            >
              {t(`nav.${key}`)}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <LanguageSwitcher />
          <button
            className={styles.menuToggle}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? t('nav.menu_close') : t('nav.menu_open')}
            aria-expanded={menuOpen}
          >
            <span className={styles.menuIcon}>{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className={styles.overlay} onClick={closeMenu} aria-hidden="true" />
      )}
    </header>
  )
}
