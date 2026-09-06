import { useTranslation } from 'react-i18next'
import styles from './LanguageSwitcher.module.css'

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()

  return (
    <div className={styles.switcher} role="group" aria-label={t('language.switch')}>
      {(['eu', 'es'] as const).map((lang) => (
        <button
          key={lang}
          onClick={() => i18n.changeLanguage(lang)}
          className={i18n.language === lang ? styles.active : ''}
          aria-current={i18n.language === lang ? 'true' : undefined}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
