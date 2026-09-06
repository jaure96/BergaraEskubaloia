import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Hero } from '@/components/sections/Hero/Hero'
import { QuickLinks } from '@/components/sections/QuickLinks/QuickLinks'
import { PlaceholderImage } from '@/components/ui/PlaceholderImage/PlaceholderImage'
import { Button } from '@/components/ui/Button/Button'
import { Card } from '@/components/ui/Card/Card'
import { useNews } from '@/hooks/useNews'
import { useSponsors } from '@/hooks/useSponsors'
import { urlFor } from '@/lib/sanity'
import styles from './HomePage.module.css'

export default function HomePage() {
  const { t } = useTranslation('home')
  const { t: tc } = useTranslation('common')
  const { t: tn } = useTranslation('news')
  const { i18n } = useTranslation()
  const lang = i18n.language === 'es' ? 'es' : 'eu'

  const { data: allNews, loading: newsLoading } = useNews()
  const { data: sponsors, loading: sponsorsLoading } = useSponsors()

  useEffect(() => {
    document.title = `Bergara Eskubaloia`
  }, [])

  const latestNews = allNews.slice(0, 3)

  return (
    <>
      <Hero />
      <QuickLinks />

      {/* Club teaser */}
      <section className={styles.teaser}>
        <div className={`container ${styles.teaserInner}`}>
          <div className={styles.teaserText}>
            <h2>{t('teaser.title')}</h2>
            <p>{t('teaser.body')}</p>
            <Button to="/club" variant="outline">{t('teaser.cta')}</Button>
          </div>
          <PlaceholderImage label="Bergara Eskubaloia" aspectRatio="4/3" className={styles.teaserImage} />
        </div>
      </section>

      {/* Latest news */}
      <section className={styles.newsSection}>
        <div className="container">
          <div className={styles.sectionHead}>
            <h2>{t('news_teaser.title')}</h2>
            <Link to="/news" className={styles.viewAll}>{tc('cta.view_all')}</Link>
          </div>
          {newsLoading ? (
            <p className={styles.loadingMsg}>{tc('loading')}</p>
          ) : (
            <div className={styles.newsGrid}>
              {latestNews.map((article) => {
                const title = lang === 'es' ? article.title_es : article.title_eu
                const excerpt = lang === 'es' ? article.excerpt_es : article.excerpt_eu
                const date = new Date(article.publishedAt).toLocaleDateString(lang === 'es' ? 'es-ES' : 'eu')
                return (
                  <Card key={article._id} hoverable>
                    {article.mainImage ? (
                      <img
                        src={urlFor(article.mainImage).width(600).height(338).auto('format').url()}
                        alt={title}
                        className={styles.newsCardImg}
                        loading="lazy"
                      />
                    ) : (
                      <div className={styles.newsCardImg} style={{ background: 'var(--color-neutral-200)' }} aria-hidden="true" />
                    )}
                    <div className={styles.newsContent}>
                      <span className={styles.newsDate}>{date}</span>
                      <h3 className={styles.newsTitle}>{title}</h3>
                      <p className={styles.newsExcerpt}>{excerpt}</p>
                      <Link to={`/news/${article.slug.current}`} className={styles.newsLink}>{tn('article.read_more')} →</Link>
                    </div>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Sponsors teaser */}
      <section className={styles.sponsorsSection}>
        <div className="container">
          <h2 className={styles.sponsorsTitle}>{t('sponsors_teaser.title')}</h2>
          <p className={styles.sponsorsSubtitle}>{t('sponsors_teaser.subtitle')}</p>
          {sponsorsLoading ? (
            <p className={styles.loadingMsg}>{tc('loading')}</p>
          ) : (
            <div className={styles.sponsorLogos}>
              {sponsors.map((s) => (
                <div key={s._id} className={styles.sponsorLogo}>
                  {s.logo ? (
                    <img
                      src={urlFor(s.logo).width(300).auto('format').url()}
                      alt={s.name}
                      className={styles.sponsorLogoImg}
                      loading="lazy"
                    />
                  ) : (
                    <PlaceholderImage label={s.name} aspectRatio="3/1" />
                  )}
                </div>
              ))}
            </div>
          )}
          <div className={styles.sponsorCta}>
            <Button to="/sponsors" variant="outline">{t('sponsors_teaser.cta')}</Button>
          </div>
        </div>
      </section>
    </>
  )
}
