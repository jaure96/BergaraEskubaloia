import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button/Button'
import styles from './Hero.module.css'

export function Hero() {
  const { t } = useTranslation('home')

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.content}`}>
        <div className={styles.text}>
          <h1 className={styles.title}>{t('hero.title')}</h1>
          <p className={styles.subtitle}>{t('hero.subtitle')}</p>
          <div className={styles.actions}>
            <Button to="/registration" size="lg">{t('hero.cta_primary')}</Button>
            <Button to="/club" size="lg" variant="outline">{t('hero.cta_secondary')}</Button>
          </div>
        </div>
        <div className={styles.visual}>
          <img src="/logo.png" alt="Bergara Eskubaloia" className={styles.logoImg} />
        </div>
      </div>
    </section>
  )
}
