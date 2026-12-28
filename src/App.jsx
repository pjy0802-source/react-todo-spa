import TodoDetailPage from './pages/TodoDetailPage'
import NotFoundPage from './pages/NotFoundPage'
import TodoEditPage from './pages/TodoEditPage'
import TodoNewPage from './pages/TodoNewPage'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from 'react-router-dom'

import HomePage from './pages/HomePage'
import TodoListPage from './pages/TodoListPage'
import './App.css'
import useTodos from './hooks/useTodos'
import Loading from './components/Loading'
import ErrorState from './components/ErrorState'
import Button from './components/Button'

function App() {
  const {
    todos,
    loading,
    error,
    reload,
    createTodo,
    updateTodo,
    deleteTodo,
  } = useTodos()

  if (loading) {
    return (
      <main className="app">
        <Loading message="할 일을 불러오는 중이에요..." />
      </main>
    )
  }

  if (error) {
    return (
      <main className="app">
        <ErrorState message={error} />
        <Button onClick={reload}>다시 시도</Button>
      </main>
    )
  }

  return (
    <BrowserRouter>
      <header>
        <nav aria-label="주요 메뉴">
          <Link to="/">홈</Link>
          {' | '}
          <Link to="/todos">할 일 목록</Link>
          {' | '}
          <Link to="/todos/new">할 일 등록</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/todos"
          element={
            <TodoListPage
              todos={todos}
              createTodo={createTodo}
              updateTodo={updateTodo}
              deleteTodo={deleteTodo}
            />
          }
        />
        <Route
          path="/todos/new"
          element={<TodoNewPage createTodo={createTodo} />}
        />

        <Route
          path="/todos/:id"
          element={<TodoDetailPage todos={todos} />}
        />
        <Route
          path="/todos/:id/edit"
          element={
            <TodoEditPage
              todos={todos}
              updateTodo={updateTodo}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App