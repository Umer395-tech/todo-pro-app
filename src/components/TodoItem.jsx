import { useState } from 'react'
import { useTodo } from '../context/TodoContext'

const priorityColors = {
  high:   { bg: 'rgba(248,113,113,0.12)', color: '#f87171', border: 'rgba(248,113,113,0.3)' },
  medium: { bg: 'rgba(251,191,36,0.12)',  color: '#fbbf24', border: 'rgba(251,191,36,0.3)'  },
  low:    { bg: 'rgba(134,239,172,0.12)', color: '#86efac', border: 'rgba(134,239,172,0.3)' },
}

export default function TodoItem({ todo }) {
  const { dispatch } = useTodo()
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const pc = priorityColors[todo.priority]

  function handleEdit() {
    if (editText.trim() && editText !== todo.text) {
      dispatch({ type: 'EDIT_TODO', payload: { id: todo.id, text: editText.trim() } })
    }
    setIsEditing(false)
  }

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '12px',
      padding: '14px 16px', marginBottom: '8px',
      background: todo.completed ? 'rgba(134,239,172,0.04)' : 'rgba(255,255,255,0.025)',
      border: `1px solid ${todo.completed ? 'rgba(134,239,172,0.18)' : 'rgba(255,255,255,0.07)'}`,
      borderRadius: '12px', transition: 'all 0.2s ease',
    }}>

      {/* Checkbox */}
      <div
        onClick={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
        style={{
          width: '20px', height: '20px', borderRadius: '6px', flexShrink: 0, cursor: 'pointer',
          border: `2px solid ${todo.completed ? '#86efac' : 'rgba(255,255,255,0.22)'}`,
          background: todo.completed ? '#86efac' : 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s',
        }}
      >
        {todo.completed && <span style={{ fontSize: '11px', color: '#1a2e1a', fontWeight: 700 }}>✓</span>}
      </div>

      {/* Text or Edit Input */}
      {isEditing ? (
        <input
          value={editText}
          onChange={e => setEditText(e.target.value)}
          onBlur={handleEdit}
          onKeyDown={e => e.key === 'Enter' && handleEdit()}
          autoFocus
          style={{
            flex: 1, background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(129,140,248,0.5)', borderRadius: '6px',
            padding: '4px 10px', color: '#e8e9f0',
            fontFamily: 'DM Sans, sans-serif', fontSize: '14px', outline: 'none',
          }}
        />
      ) : (
        <span
          onDoubleClick={() => setIsEditing(true)}
          title="Double-click to edit"
          style={{
            flex: 1, fontSize: '14px', cursor: 'text',
            color: todo.completed ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.88)',
            textDecoration: todo.completed ? 'line-through' : 'none', transition: 'all 0.2s',
          }}
        >{todo.text}</span>
      )}

      {/* Category Badge */}
      <span style={{
        fontSize: '10px', padding: '3px 8px', borderRadius: '20px',
        background: 'rgba(129,140,248,0.1)', color: '#818cf8',
        border: '1px solid rgba(129,140,248,0.22)', fontFamily: 'DM Mono, monospace',
        whiteSpace: 'nowrap',
      }}>{todo.category}</span>

      {/* Priority Badge */}
      <span style={{
        fontSize: '10px', padding: '3px 8px', borderRadius: '20px',
        background: pc.bg, color: pc.color, border: `1px solid ${pc.border}`,
        fontFamily: 'DM Mono, monospace', textTransform: 'uppercase',
        letterSpacing: '0.05em', whiteSpace: 'nowrap',
      }}>{todo.priority}</span>

      {/* Delete Button */}
      <button
        onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}
        onMouseEnter={e => e.currentTarget.style.color = '#f87171'}
        onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.18)'}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontSize: '14px', color: 'rgba(255,255,255,0.18)',
          padding: '2px 4px', transition: 'color 0.2s', flexShrink: 0,
        }}
      >✕</button>
    </div>
  )
}
