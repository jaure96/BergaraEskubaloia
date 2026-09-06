import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../Button/Button'
import styles from './ContactForm.module.css'

interface FormState {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

export function ContactForm() {
  const { t } = useTranslation('contact')
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className={styles.success}>
        <span className={styles.successIcon}>✓</span>
        <p>{t('form.success')}</p>
      </div>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="name">{t('form.name')}</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder={t('form.name_placeholder')}
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="email">{t('form.email')}</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder={t('form.email_placeholder')}
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="phone">{t('form.phone')}</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder={t('form.phone_placeholder')}
            value={form.phone}
            onChange={handleChange}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="subject">{t('form.subject')}</label>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder={t('form.subject_placeholder')}
            value={form.subject}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="message">{t('form.message')}</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder={t('form.message_placeholder')}
          value={form.message}
          onChange={handleChange}
          required
        />
      </div>
      <Button type="submit" size="lg">{t('form.submit')}</Button>
    </form>
  )
}
