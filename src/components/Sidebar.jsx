
import styles from '../styles/Sidebar.module.css'

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <h2>NORTHLINE</h2>
        <p>Sales workspace</p>
      </div>

      <nav className={styles.navigation} aria-label="Main navigation">
        <a href="#overview" className={styles.activeLink}>
          Overview
        </a>
      </nav>
    </aside>
  )
}

export default Sidebar
