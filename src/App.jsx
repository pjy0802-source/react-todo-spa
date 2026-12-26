import { useState } from 'react'
import './App.css'

function App() {
  const [title, setTitle] = useState('')
  const [todos, setTodos] = useState([])
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedTitle = title.trim()

    if (!trimmedTitle) {
      setError('할 일을 입력해주세요.')
      return
    }

    const newTodo = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      completed: false,
    }

    setTodos((previousTodos) => [...previousTodos, newTodo])
    setTitle('')
    setError('')
  }
  function handleToggle(id) {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }
  function handleDelete(id) {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    )
  }
  return (
    <main className="app">
      <h1>나의 할 일 관리</h1>
      <p>오늘 해야 할 일을 하나씩 기록해보세요.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="todo-title">할 일</label>

        <input
          id="todo-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="예: React 공부하기"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'title-error' : undefined}
        />

        {error && (
          <p id="title-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit">추가</button>
      </form>

      <p>입력 미리보기: {title || '아직 입력하지 않았어요.'}</p>

      <h2>할 일 목록 ({todos.length}개)</h2>

      {todos.length === 0 ? (
        <p>아직 할 일이 없어요. 첫 할 일을 추가해보세요.</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo.id)}
                />

                <span
                  style={{
                    textDecoration: todo.completed ? 'line-through' : 'none',
                  }}
                >
                  {todo.title}
                </span>
              </label>
              <button
                type="button"
                onClick={() => handleDelete(todo.id)}
              >
                삭제
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App