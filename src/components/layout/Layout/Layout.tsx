import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Header } from '../Header/Header'
import { Footer } from '../Footer/Footer'
import { useScrollToTop } from '@/hooks/useScrollToTop'
import styles from './Layout.module.css'

export default function Layout() {
  useScrollToTop()
  const { i18n } = useTranslation()

  useEffect(() => {
    document.documentElement.lang = i18n.language
  }, [i18n.language])

  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
