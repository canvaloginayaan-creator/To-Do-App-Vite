import styles from './TodoCard.module.css'
import {
  CalendarIcon,
  CheckCircleIcon,
  CheckIcon,
  CircleIcon,
  PencilIcon,
  TrashIcon,
  UndoIcon,
} from '../Icons/Icons'

function TodoCard({ title, description, priority, completed, due }) {
  const cardClass = [
    styles.card,
    styles[`priority${priority}`],
    completed ? styles.completed : '',
  ].join(' ')

  return (
    <li className={cardClass}>
      <div className={styles.top}>
        <span className={styles.status}>
          {completed ? (
            <CheckCircleIcon width={22} height={22} />
          ) : (
            <CircleIcon width={22} height={22} />
          )}
          <span className={styles.srOnly}>{completed ? 'Completed' : 'Not completed'}</span>
        </span>
        <h3 className={styles.title}>{title}</h3>
      </div>

      <p className={styles.description}>{description}</p>

      <div className={styles.meta}>
        <span className={styles.badge}>{priority} priority</span>
        <span className={styles.due}>
          <CalendarIcon width={15} height={15} />
          {due}
        </span>
      </div>

      <div className={styles.actions}>
        <button type="button" className={`${styles.action} ${styles.complete}`}>
          {completed ? (
            <UndoIcon width={16} height={16} />
          ) : (
            <CheckIcon width={16} height={16} strokeWidth={2.5} />
          )}
          {completed ? 'Reopen' : 'Complete'}
        </button>
        <button type="button" className={`${styles.action} ${styles.edit}`}>
          <PencilIcon width={16} height={16} />
          Edit
        </button>
        <button type="button" className={`${styles.action} ${styles.delete}`}>
          <TrashIcon width={16} height={16} />
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoCard
