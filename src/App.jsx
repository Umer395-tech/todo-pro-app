import { TodoProvider } from './context/TodoContext'
import AddTodo from './components/AddTodo'
import FilterBar from './components/FilterBar'
import TodoList from './components/TodoList'
import StatsBar from './components/StatsBar'

export default function App() {
  return (
    <TodoProvider>
      <div style={{
        minHeight: '100vh', background: '#0f1117',
        display: 'flex', alignItems: 'flex-start',
        justifyContent: 'center', padding: '40px 16px',
      }}>
        <div style={{ width: '100%', maxWidth: '580px' }}>

          {/* ── Header ── */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '6px' }}>
              <div style={{
                width: '38px', height: '38px', borderRadius: '11px',
                background: 'linear-gradient(135deg, #818cf8, #6366f1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '20px', flexShrink: 0,
              }}>✓</div>
              <h1 style={{
                fontSize: '26px', fontWeight: 700,
                color: '#e8e9f0', letterSpacing: '-0.02em',
              }}>
                Todo <span style={{ color: '#818cf8' }}>Pro</span>
              </h1>
            </div>
            <p style={{
              fontSize: '12px', color: 'rgba(255,255,255,0.28)',
              marginLeft: '52px', fontFamily: 'DM Mono, monospace',
              letterSpacing: '0.03em',
            }}>
              by Umer Ameer
            </p>
          </div>

          {/* ── Stats & Progress ── */}
          <StatsBar />

          {/* ── Add Todo Form ── */}
          <AddTodo />

          {/* ── Search & Filter ── */}
          <FilterBar />

          {/* ── Todo List ── */}
          <TodoList />

          {/* ── Footer Hint ── */}
          <p style={{
            textAlign: 'center', marginTop: '40px',
            fontSize: '11px', color: 'rgba(255,255,255,0.13)',
            fontFamily: 'DM Mono, monospace', letterSpacing: '0.02em',
          }}>
            double-click any task to edit
          </p>

        </div>
      </div>
    </TodoProvider>
  )
}
