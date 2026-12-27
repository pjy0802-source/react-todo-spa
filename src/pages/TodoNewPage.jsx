import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import TodoForm from '../components/TodoForm'

function TodoNewPage({ setTodos }) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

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
    navigate(`/todos/${newTodo.id}`)
  }

  return (
    <main className="app">
      <PageHeader
        title="할 일 등록"
        description="새로운 할 일을 기록해보세요."
      />

      <TodoForm
        value={title}
        error={error}
        onChange={(event) => setTitle(event.target.value)}
        onSubmit={handleSubmit}
      />

      <p>입력 미리보기: {title || '아직 입력하지 않았어요.'}</p>

      <Link to="/todos">목록으로 돌아가기</Link>
    </main>
  )
}

export default TodoNewPage