import { Studio } from 'sanity'
import config from '@/sanity/config'
import styles from './StudioPage.module.css'

export default function StudioPage() {
  return (
    <div className={styles.wrapper}>
      <Studio config={config} />
    </div>
  )
}
