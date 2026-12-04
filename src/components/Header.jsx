
import styles from '../styles/Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <span className={styles.brand}>NORTHLINE</span>
      <span className={styles.separator}>/</span>
      <span className={styles.section}>Overview</span>
    </header>
  )
}

export default Header
