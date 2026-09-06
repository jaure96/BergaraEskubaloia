import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '@/components/ui/PageHero/PageHero'
import { Badge } from '@/components/ui/Badge/Badge'
import { Button } from '@/components/ui/Button/Button'
import { useSponsors } from '@/hooks/useSponsors'
import { urlFor } from '@/lib/sanity'
import type { SanitySponsor } from '@/types/sanity'
import styles from './SponsorsPage.module.css'

const TIER_ORDER: SanitySponsor['tier'][] = ['gold', 'silver', 'bronze']

export default function SponsorsPage() {
  const { t } = useTranslation('sponsors')
  const { t: tc } = useTranslation('common')
  const { i18n } = useTranslation()
  const lang = i18n.language === 'es' ? 'es' : 'eu'

  const { data: sponsors, loading, error } = useSponsors()

  useEffect(() => {
    document.title = `${t('page_title')} — ${tc('meta.site_name')}`
  }, [t, tc])

  return (
    <>
      <PageHero title={t('page_title')} subtitle={t('page_subtitle')} />

      <section className={styles.sponsorsSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>{t('current.title')}</h2>
          <p className={styles.sectionSubtitle}>{t('current.subtitle')}</p>
          <p className={styles.intro}>{t('intro')}</p>

          {loading ? (
            <p className={styles.loadingMsg}>{tc('loading')}</p>
          ) : error ? (
            <p className={styles.loadingMsg}>{tc('error')}</p>
          ) : (
            TIER_ORDER.map((tier) => {
              const tierSponsors = sponsors.filter((s) => s.tier === tier)
              if (tierSponsors.length === 0) return null
              return (
                <div key={tier} className={styles.tierGroup}>
                  <h3 className={styles.tierTitle}>{t(`tiers.${tier}`)}</h3>
                  <div className={`${styles.sponsorGrid} ${styles[tier]}`}>
                    {tierSponsors.map((sponsor) => {
                      const desc = lang === 'es' ? sponsor.description_es : sponsor.description_eu
                      return (
                        <a
                          key={sponsor._id}
                          href={sponsor.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.sponsorCard}
                        >
                          {sponsor.logo ? (
                            <img
                              src={urlFor(sponsor.logo).width(400).auto('format').url()}
                              alt={sponsor.name}
                              className={styles.sponsorLogoImg}
                              loading="lazy"
                            />
                          ) : (
                            <div className={styles.sponsorLogoPlaceholder}>{sponsor.name}</div>
                          )}
                          <div className={styles.sponsorInfo}>
                            <span className={styles.sponsorName}>{sponsor.name}</span>
                            <Badge variant="neutral">{t(`tiers.${tier}`)}</Badge>
                          </div>
                          {desc && <p className={styles.sponsorDesc}>{desc}</p>}
                        </a>
                      )
                    })}
                  </div>
                </div>
              )
            })
          )}
        </div>
      </section>

      <section className={styles.becomeSection}>
        <div className="container">
          <div className={styles.becomeCard}>
            <h2>{t('become.title')}</h2>
            <p>{t('become.subtitle')}</p>
            <h3>{t('become.why_title')}</h3>
            <ul className={styles.reasons}>
              {(t('become.reasons', { returnObjects: true }) as string[]).map((r, i) => (
                <li key={i}>✓ {r}</li>
              ))}
            </ul>
            <p className={styles.jerseyNote}>{t('become.jersey_note')}</p>
            <Button to="/contact" size="lg">{t('become.contact_cta')}</Button>
          </div>
        </div>
      </section>
    </>
  )
}
