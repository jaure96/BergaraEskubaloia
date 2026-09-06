import type { ReactNode } from 'react'
import styles from './Badge.module.css'

interface Props {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'neutral'
}

export function Badge({ children, variant = 'primary' }: Props) {
  return <span className={`${styles.badge} ${styles[variant]}`}>{children}</span>
}
