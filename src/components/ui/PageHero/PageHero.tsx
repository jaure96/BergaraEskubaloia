import styles from './PageHero.module.css'

interface Props {
  title: string
  subtitle?: string
}

export function PageHero({ title, subtitle }: Props) {
  return (
    <div className={styles.hero}>
      <div className="container">
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
    </div>
  )
}
