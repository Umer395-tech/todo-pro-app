import { useTodo } from '../context/TodoContext'

export default function FilterBar() {
  const { state, dispatch } = useTodo()
  const { todos, filter, searchQuery } = state

  const total = todos.length
  const completed = todos.filter(t => t.completed).length
  const active = total - completed

  const tabs = [
    { key: 'all',       label: `All (${total})`       },
    { key: 'active',    label: `Active (${active})`   },
    { key: 'completed', label: `Done (${completed})`  },
  ]

  return (
    <div style={{ marginBottom: '20px' }}>
      {/* Search Input */}
      <input
        value={searchQuery}
        onChange={e => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
        placeholder="🔍  Search tasks..."
        style={{
          width: '100%', background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px',
          padding: '10px 14px', color: '#e8e9f0',
          fontFamily: 'DM Sans, sans-serif', fontSize: '14px',
          outline: 'none', marginBottom: '12px',
        }}
      />

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px' }}>
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => dispatch({ type: 'SET_FILTER', payload: tab.key })}
            style={{
              flex: 1, padding: '8px 4px', borderRadius: '8px', cursor: 'pointer',
              fontFamily: 'DM Sans, sans-serif', fontSize: '13px', fontWeight: 500,
              border: filter === tab.key
                ? '1px solid rgba(129,140,248,0.45)'
                : '1px solid rgba(255,255,255,0.07)',
              background: filter === tab.key
                ? 'rgba(129,140,248,0.13)'
                : 'rgba(255,255,255,0.025)',
              color: filter === tab.key ? '#818cf8' : 'rgba(255,255,255,0.4)',
              transition: 'all 0.2s',
            }}
          >{tab.label}</button>
        ))}
      </div>
    </div>
  )
}
