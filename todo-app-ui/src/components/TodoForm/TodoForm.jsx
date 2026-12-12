import styles from './TodoForm.module.css'
import { PlusIcon } from '../Icons/Icons'

function TodoForm() {
  return (
    <form className={styles.form} aria-labelledby="add-todo-heading">
      <h2 id="add-todo-heading" className={styles.heading}>
        Add a todo
      </h2>

      <div className={`${styles.field} ${styles.title}`}>
        <label htmlFor="todo-title" className={styles.label}>
          Title
        </label>
        <input
          id="todo-title"
          className={styles.input}
          type="text"
          placeholder="e.g. Write the README"
        />
      </div>

      <div className={`${styles.field} ${styles.description}`}>
        <label htmlFor="todo-description" className={styles.label}>
          Description
        </label>
        <textarea
          id="todo-description"
          className={styles.textarea}
          rows="4"
          placeholder="Add a few details so you remember what this is for"
        />
      </div>

      <div className={`${styles.field} ${styles.priority}`}>
        <label htmlFor="todo-priority" className={styles.label}>
          Priority
        </label>
        <select id="todo-priority" className={styles.select} defaultValue="Medium">
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      {/* type="button": this is a design-only UI, so nothing should submit */}
      <button type="button" className={styles.submit}>
        <PlusIcon width={18} height={18} strokeWidth={2.5} />
        Add todo
      </button>
    </form>
  )
}

export default TodoForm
