import styles from './Home.module.css'
import Header from '../../components/Header/Header'
import Stats from '../../components/Stats/Stats'
import TodoForm from '../../components/TodoForm/TodoForm'
import SearchBar from '../../components/SearchBar/SearchBar'
import FilterButtons from '../../components/FilterButtons/FilterButtons'
import TodoCard from '../../components/TodoCard/TodoCard'
import { todos, filters } from '../../data/todos'

function Home() {
  // Plain calculations on the static data: no state or hooks involved.
  const total = todos.length
  const completed = todos.filter((todo) => todo.completed).length
  const active = total - completed

  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.main}>
        <Stats total={total} active={active} completed={completed} />

        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <TodoForm />
          </aside>

          <section className={styles.content} aria-labelledby="list-heading">
            <h2 id="list-heading" className={styles.heading}>
              Your todos
            </h2>

            <div className={styles.toolbar}>
              <SearchBar />
              <FilterButtons filters={filters} active="All" />
            </div>

            <ul className={styles.list}>
              {todos.map((todo) => (
                <TodoCard
                  key={todo.id}
                  title={todo.title}
                  description={todo.description}
                  priority={todo.priority}
                  completed={todo.completed}
                  due={todo.due}
                />
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  )
}

export default Home
