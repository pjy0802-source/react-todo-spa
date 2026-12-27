import { useState } from 'react'
import './App.css'
import PageHeader from './components/PageHeader'
import Button from './components/Button'
import EmptyState from './components/EmptyState'

function App() {
  const [title, setTitle] = useState('')
  const [todos, setTodos] = useState([])
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editError, setEditError] = useState('')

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
  function handleEditStart(todo) {
    setEditingId(todo.id)
    setEditTitle(todo.title)
    setEditError('')
  }

  function handleEditCancel() {
    setEditingId(null)
    setEditTitle('')
    setEditError('')
  }

  function handleEditSave(event, id) {
    event.preventDefault()

    const trimmedTitle = editTitle.trim()

    if (!trimmedTitle) {
      setEditError('할 일을 입력해주세요.')
      return
    }

    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id
          ? { ...todo, title: trimmedTitle }
          : todo
      )
    )

    handleEditCancel()
  }
  return (
    <main className="app">
      <PageHeader
        title="나의 할 일 관리"
        description="오늘 해야 할 일을 하나씩 기록해보세요."
      />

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

        <Button type="submit">추가</Button>
      </form>

      <p>입력 미리보기: {title || '아직 입력하지 않았어요.'}</p>

      <h2>할 일 목록 ({todos.length}개)</h2>

      {todos.length === 0 ? (
        <EmptyState message="아직 할 일이 없어요. 첫 할 일을 추가해보세요." />
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              {editingId === todo.id ? (
                <form onSubmit={(event) => handleEditSave(event, todo.id)}>
                  <label htmlFor={`edit-${todo.id}`}>할 일 수정</label>

                  <input
                    id={`edit-${todo.id}`}
                    type="text"
                    value={editTitle}
                    onChange={(event) => setEditTitle(event.target.value)}
                    aria-invalid={Boolean(editError)}
                    aria-describedby={editError ? 'edit-error' : undefined}
                  />

                  {editError && (
                    <p id="edit-error" role="alert">
                      {editError}
                    </p>
                  )}

                  <Button type="submit">저장</Button>
                  <Button type="button" onClick={handleEditCancel}>
                    취소
                  </Button>
                </form>
              ) : (
                <>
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

                  <Button type="button" onClick={() => handleEditStart(todo)}>
                    수정
                  </Button>

                  <Button type="button" onClick={() => handleDelete(todo.id)}>
                    삭제
                  </Button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App