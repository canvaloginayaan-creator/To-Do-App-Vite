import styles from './Header.module.css'
import { CheckIcon } from '../Icons/Icons'

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <span className={styles.mark}>
          <CheckIcon width={22} height={22} strokeWidth={3} />
        </span>
        <div>
          <h1 className={styles.title}>Todo App</h1>
          <p className={styles.tagline}>Plan the day, then check it off.</p>
        </div>
      </div>
    </header>
  )
}

export default Header
