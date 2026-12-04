import Link from 'next/link'

import styles from './not-found.module.css'

export default function NotFound() {
  return (
    <main className={`wrap ${styles.page}`}>
      <p className={styles.code}>۴۰۴</p>
      <h1 className={styles.title}>این صفحه پیدا نشد.</h1>
      <Link className="btn btn--primary" href="/">
        بازگشت به صفحه‌ی اصلی
      </Link>
    </main>
  )
}
