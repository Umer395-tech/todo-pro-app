import { useTodo } from '../context/TodoContext'

export default function StatsBar() {
  const { state, dispatch } = useTodo()
  const { todos } = state

  const total = todos.length
  const completed = todos.filter(t => t.completed).length
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <div style={{ marginBottom: '24px' }}>
      {/* Label Row */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: '8px',
      }}>
        <span style={{
          fontSize: '12px', color: 'rgba(255,255,255,0.35)',
          fontFamily: 'DM Mono, monospace',
        }}>
          {completed} of {total} tasks completed
        </span>
        <span style={{
          fontSize: '12px', color: '#818cf8',
          fontFamily: 'DM Mono, monospace', fontWeight: 600,
        }}>{percent}%</span>
      </div>

      {/* Progress Bar */}
      <div style={{
        height: '4px', background: 'rgba(255,255,255,0.06)',
        borderRadius: '4px', overflow: 'hidden',
      }}>
        <div style={{
          height: '100%', width: `${percent}%`,
          background: 'linear-gradient(90deg, #818cf8, #86efac)',
          borderRadius: '4px', transition: 'width 0.5s ease',
        }} />
      </div>

      {/* Clear Completed */}
      {completed > 0 && (
        <button
          onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(248,113,113,0.08)'
            e.currentTarget.style.color = '#f87171'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'none'
            e.currentTarget.style.color = 'rgba(248,113,113,0.5)'
          }}
          style={{
            marginTop: '10px', background: 'none',
            border: '1px solid rgba(248,113,113,0.18)',
            borderRadius: '8px', padding: '5px 12px',
            color: 'rgba(248,113,113,0.5)',
            fontFamily: 'DM Sans, sans-serif', fontSize: '12px',
            cursor: 'pointer', transition: 'all 0.2s',
          }}
        >Clear Completed ({completed})</button>
      )}
    </div>
  )
}
