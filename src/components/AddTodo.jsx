import { useState } from 'react'
import { useTodo } from '../context/TodoContext'

const inputStyle = {
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '10px', padding: '10px 14px',
  color: '#e8e9f0', fontFamily: 'DM Sans, sans-serif',
  fontSize: '14px', outline: 'none', transition: 'border 0.2s',
}

export default function AddTodo() {
  const { dispatch } = useTodo()
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')
  const [category, setCategory] = useState('General')

  function handleAdd() {
    if (!text.trim()) return
    dispatch({
      type: 'ADD_TODO',
      payload: {
        id: Date.now().toString(),
        text: text.trim(),
        completed: false,
        priority,
        category,
      },
    })
    setText('')
    setPriority('medium')
  }

  return (
    <div style={{
      background: 'rgba(255,255,255,0.025)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: '14px', padding: '20px', marginBottom: '20px',
    }}>
      {/* Main Input Row */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          placeholder="Add a new task..."
          style={{ ...inputStyle, flex: 1 }}
          onFocus={e => e.target.style.borderColor = 'rgba(129,140,248,0.5)'}
          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
        />
        <button
          onClick={handleAdd}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          style={{
            background: 'linear-gradient(135deg, #818cf8, #6366f1)',
            border: 'none', borderRadius: '10px', padding: '10px 22px',
            color: '#fff', fontFamily: 'DM Sans, sans-serif',
            fontSize: '14px', fontWeight: 600, cursor: 'pointer', transition: 'opacity 0.2s',
          }}
        >+ Add</button>
      </div>

      {/* Priority + Category Row */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <select value={priority} onChange={e => setPriority(e.target.value)}
          style={{ ...inputStyle, flex: 1, cursor: 'pointer' }}>
          <option value="high">🔴 High Priority</option>
          <option value="medium">🟡 Medium Priority</option>
          <option value="low">🟢 Low Priority</option>
        </select>
        <select value={category} onChange={e => setCategory(e.target.value)}
          style={{ ...inputStyle, flex: 1, cursor: 'pointer' }}>
          <option>General</option>
          <option>Study</option>
          <option>Project</option>
          <option>Personal</option>
          <option>Work</option>
        </select>
      </div>
    </div>
  )
}
