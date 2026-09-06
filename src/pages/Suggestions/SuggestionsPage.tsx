import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '@/components/ui/PageHero/PageHero'
import { Button } from '@/components/ui/Button/Button'
import styles from './SuggestionsPage.module.css'

type Category = 'general' | 'training' | 'facilities' | 'communication' | 'other'

export default function SuggestionsPage() {
  const { t } = useTranslation('suggestions')
  const { t: tc } = useTranslation('common')
  const [anonymous, setAnonymous] = useState(false)
  const [name, setName] = useState('')
  const [category, setCategory] = useState<Category>('general')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    document.title = `${t('page_title')} — ${tc('meta.site_name')}`
  }, [t, tc])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const categories: Category[] = ['general', 'training', 'facilities', 'communication', 'other']

  if (submitted) {
    return (
      <>
        <PageHero title={t('page_title')} />
        <section className={styles.content}>
          <div className="container">
            <div className={styles.success}>
              <span className={styles.successIcon}>✓</span>
              <p>{t('form.success')}</p>
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <PageHero title={t('page_title')} subtitle={t('page_subtitle')} />

      <section className={styles.content}>
        <div className="container">
          <p className={styles.intro}>{t('intro')}</p>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="sug-category">{t('form.category')}</label>
              <select
                id="sug-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{t(`form.categories.${cat}`)}</option>
                ))}
              </select>
            </div>

            <div className={styles.anonymousRow}>
              <input
                id="anonymous"
                type="checkbox"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
              />
              <label htmlFor="anonymous">{t('form.anonymous')}</label>
            </div>

            {!anonymous && (
              <div className={styles.field}>
                <label htmlFor="sug-name">{t('form.name')}</label>
                <input
                  id="sug-name"
                  type="text"
                  placeholder={t('form.name_placeholder')}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}

            <div className={styles.field}>
              <label htmlFor="sug-message">{t('form.message')}</label>
              <textarea
                id="sug-message"
                rows={6}
                placeholder={t('form.message_placeholder')}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <Button type="submit" size="lg" disabled={!message.trim()}>
              {t('form.submit')}
            </Button>
          </form>
        </div>
      </section>
    </>
  )
}
