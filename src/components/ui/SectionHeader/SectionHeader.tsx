import type { ReactNode } from 'react'
import styles from './SectionHeader.module.css'

interface Props {
  title: string
  subtitle?: string
  centered?: boolean
  children?: ReactNode
}

export function SectionHeader({ title, subtitle, centered = false, children }: Props) {
  return (
    <div className={`${styles.header} ${centered ? styles.centered : ''}`}>
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      {children}
    </div>
  )
}
