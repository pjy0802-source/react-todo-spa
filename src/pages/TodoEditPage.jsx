import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'
import TodoEditForm from '../components/TodoEditForm'

function TodoEditPage({ todos, updateTodo }) {
  const { id } = useParams()
  const todo = todos.find((item) => item.id === id)

  if (!todo) {
    return (
      <main className="app">
        <EmptyState message="수정할 할 일을 찾을 수 없어요." />
        <Link to="/todos">목록으로 돌아가기</Link>
      </main>
    )
  }

  return (
    <TodoEditContent
      key={todo.id}
      todo={todo}
      updateTodo={updateTodo}
    />
  )
}

function TodoEditContent({ todo, updateTodo }) {
  const [editTitle, setEditTitle] = useState(todo.title)
  const [editError, setEditError] = useState('')
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()

    if (saving) {
      return
    }

    const trimmedTitle = editTitle.trim()

    if (!trimmedTitle) {
      setEditError('할 일을 입력해주세요.')
      return
    }

    setSaving(true)
    setEditError('')

    try {
      await updateTodo(todo.id, {
        title: trimmedTitle,
      })

      navigate(`/todos/${todo.id}`)
    } catch {
      setEditError('수정하지 못했어요. 잠시 후 다시 시도해주세요.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="app">
      <PageHeader
        title="할 일 수정"
        description="제목을 수정하고 저장하세요."
      />

      <TodoEditForm
        todoId={todo.id}
        value={editTitle}
        error={editError}
        onChange={(event) => setEditTitle(event.target.value)}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/todos/${todo.id}`)}
        submitting={saving}
      />
    </main>
  )
}

export default TodoEditPage