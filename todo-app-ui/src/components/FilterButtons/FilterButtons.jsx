import styles from './FilterButtons.module.css'

// "active" is passed in as a prop so the selected look can be previewed without any state.
function FilterButtons({ filters, active }) {
  return (
    <div className={styles.group} role="group" aria-label="Filter todos">
      {filters.map((name) => (
        <button
          key={name}
          type="button"
          className={`${styles.button} ${name === active ? styles.active : ''}`}
          aria-pressed={name === active}
        >
          {name}
        </button>
      ))}
    </div>
  )
}

export default FilterButtons
