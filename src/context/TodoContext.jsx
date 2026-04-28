import { createContext, useContext, useReducer } from 'react'

const TodoContext = createContext()

const initialState = {
  todos: [
    { id: '1', text: 'Learn React Components', completed: true, priority: 'high', category: 'Study' },
    { id: '2', text: 'Build Todo Pro App', completed: false, priority: 'high', category: 'Project' },
    { id: '3', text: 'Submit Assignment on Time', completed: false, priority: 'medium', category: 'Study' },
    { id: '4', text: 'Push code to GitHub', completed: false, priority: 'low', category: 'Project' },
  ],
  filter: 'all',
  searchQuery: '',
}

function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO':
      return { ...state, todos: [action.payload, ...state.todos] }
    case 'DELETE_TODO':
      return { ...state, todos: state.todos.filter(t => t.id !== action.payload) }
    case 'TOGGLE_TODO':
      return { ...state, todos: state.todos.map(t => t.id === action.payload ? { ...t, completed: !t.completed } : t) }
    case 'EDIT_TODO':
      return { ...state, todos: state.todos.map(t => t.id === action.payload.id ? { ...t, text: action.payload.text } : t) }
    case 'SET_FILTER':
      return { ...state, filter: action.payload }
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload }
    case 'CLEAR_COMPLETED':
      return { ...state, todos: state.todos.filter(t => !t.completed) }
    default:
      return state
  }
}

export function TodoProvider({ children }) {
  const [state, dispatch] = useReducer(todoReducer, initialState)
  return (
    <TodoContext.Provider value={{ state, dispatch }}>
      {children}
    </TodoContext.Provider>
  )
}

export function useTodo() {
  return useContext(TodoContext)
}
