import TodoDetailPage from './pages/TodoDetailPage'
import NotFoundPage from './pages/NotFoundPage'
import TodoEditPage from './pages/TodoEditPage'
import TodoNewPage from './pages/TodoNewPage'
import { useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from 'react-router-dom'

import HomePage from './pages/HomePage'
import TodoListPage from './pages/TodoListPage'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])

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
              setTodos={setTodos}
            />
          }
        />
        <Route
          path="/todos/new"
          element={<TodoNewPage setTodos={setTodos} />}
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
              setTodos={setTodos}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App