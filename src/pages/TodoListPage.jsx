import { useState } from 'react'
import '../App.css'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'
import TodoItem from '../components/TodoItem'
import TodoEditForm from '../components/TodoEditForm'
import TodoForm from '../components/TodoForm'

function TodoListPage({ todos, setTodos }) {
  const [title, setTitle] = useState('')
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

      <TodoForm
        value={title}
        error={error}
        onChange={(event) => setTitle(event.target.value)}
        onSubmit={handleSubmit}
      />

      <p>입력 미리보기: {title || '아직 입력하지 않았어요.'}</p>

      <h2>할 일 목록 ({todos.length}개)</h2>

      {todos.length === 0 ? (
        <EmptyState message="아직 할 일이 없어요. 첫 할 일을 추가해보세요." />
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              {editingId === todo.id ? (
                <TodoEditForm
                  todoId={todo.id}
                  value={editTitle}
                  error={editError}
                  onChange={(event) => setEditTitle(event.target.value)}
                  onSubmit={(event) => handleEditSave(event, todo.id)}
                  onCancel={handleEditCancel}
                />
              ) : (
                <TodoItem
                  todo={todo}
                  onToggle={handleToggle}
                  onEdit={handleEditStart}
                  onDelete={handleDelete}
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default TodoListPage