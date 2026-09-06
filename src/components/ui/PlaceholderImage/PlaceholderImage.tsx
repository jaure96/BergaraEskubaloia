import styles from './PlaceholderImage.module.css'

interface Props {
  label?: string
  aspectRatio?: string
  className?: string
}

export function PlaceholderImage({ label, aspectRatio = '16/9', className }: Props) {
  return (
    <div
      className={`${styles.placeholder} ${className ?? ''}`}
      style={{ aspectRatio }}
      aria-hidden="true"
    >
      {label && <span className={styles.label}>{label}</span>}
    </div>
  )
}
