import styles from './SearchBar.module.css'
import { SearchIcon } from '../Icons/Icons'

function SearchBar() {
  return (
    <div className={styles.wrapper}>
      <label htmlFor="todo-search" className={styles.srOnly}>
        Search todos
      </label>
      <SearchIcon className={styles.icon} width={18} height={18} />
      <input
        id="todo-search"
        className={styles.input}
        type="search"
        placeholder="Search by title or description"
      />
    </div>
  )
}

export default SearchBar
