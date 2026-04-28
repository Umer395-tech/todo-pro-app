import { useTodo } from '../context/TodoContext'
import TodoItem from './TodoItem'

export default function TodoList() {
  const { state } = useTodo()
  const { todos, filter, searchQuery } = state

  const filtered = todos.filter(todo => {
    const matchFilter =
      filter === 'all' ? true :
      filter === 'active' ? !todo.completed :
      todo.completed

    const matchSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase())
    return matchFilter && matchSearch
  })

  if (filtered.length === 0) {
    return (
      <div style={{
        textAlign: 'center', padding: '48px 24px',
        color: 'rgba(255,255,255,0.2)', fontSize: '14px',
        fontFamily: 'DM Mono, monospace',
      }}>
        <div style={{ fontSize: '36px', marginBottom: '14px' }}>
          {filter === 'completed' ? '🎉' : '📋'}
        </div>
        {filter === 'completed'
          ? 'No completed tasks yet. Keep going!'
          : searchQuery
          ? `No tasks found for "${searchQuery}"`
          : 'No tasks here. Add one above!'}
      </div>
    )
  }

  return (
    <div>
      {filtered.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}
