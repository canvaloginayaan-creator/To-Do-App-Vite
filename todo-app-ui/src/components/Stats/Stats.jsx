import styles from './Stats.module.css'

function Stats({ total, active, completed }) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <section className={styles.stats} aria-label="Todo summary">
      <div className={styles.tile}>
        <p className={styles.value}>{total}</p>
        <p className={styles.label}>Total todos</p>
      </div>
      <div className={styles.tile}>
        <p className={styles.value}>{active}</p>
        <p className={styles.label}>Still to do</p>
      </div>
      <div className={styles.tile}>
        <p className={styles.value}>{completed}</p>
        <p className={styles.label}>Completed</p>
      </div>
      <div className={styles.tile}>
        <p className={styles.value}>{percent}%</p>
        <p className={styles.label}>Progress</p>
        <div className={styles.track} aria-hidden="true">
          <div className={styles.fill} style={{ width: `${percent}%` }} />
        </div>
      </div>
    </section>
  )
}

export default Stats
