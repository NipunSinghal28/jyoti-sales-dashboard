import styles from '../styles/StatCard.module.css';

function StatCard({ title, value, description, Icon, tone = 'default' }) {
  return (
    <article className={styles.card}>
      <div className={styles.cardTop}>
        <p className={styles.title}>{title}</p>
        {Icon && (
          <span className={`${styles.iconWrap} ${styles[tone]}`} aria-hidden="true">
            <Icon size={19} strokeWidth={1.9} />
          </span>
        )}
      </div>
      <h2 className={styles.value}>{value}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </article>
  );
}

export default StatCard;
