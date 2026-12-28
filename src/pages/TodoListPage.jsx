import { useState } from 'react'
import '../App.css'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'
import TodoItem from '../components/TodoItem'
import TodoEditForm from '../components/TodoEditForm'
import TodoForm from '../components/TodoForm'
import ErrorState from '../components/ErrorState'
import Loading from '../components/Loading'

function TodoListPage({ todos, createTodo, updateTodo, deleteTodo }) {
    const [title, setTitle] = useState('')
    const [error, setError] = useState('')
    const [editingId, setEditingId] = useState(null)
    const [editTitle, setEditTitle] = useState('')
    const [editError, setEditError] = useState('')
    const [saving, setSaving] = useState(false)
    const [updating, setUpdating] = useState(false)
    const [actionError, setActionError] = useState('')
    const [editSaving, setEditSaving] = useState(false)
    const [deleting, setDeleting] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()

        if (saving) {
            return
        }

        const trimmedTitle = title.trim()

        if (!trimmedTitle) {
            setError('할 일을 입력해주세요.')
            return
        }

        setSaving(true)
        setError('')

        try {
            await createTodo(trimmedTitle)
            setTitle('')
        } catch {
            setError('저장하지 못했어요. 잠시 후 다시 시도해주세요.')
        } finally {
            setSaving(false)
        }
    }
    async function handleToggle(id) {
        if (updating) {
            return
        }

        const todo = todos.find((item) => item.id === id)

        if (!todo) {
            return
        }

        setUpdating(true)
        setActionError('')

        try {
            await updateTodo(id, {
                completed: !todo.completed,
            })
        } catch {
            setActionError('완료 상태를 저장하지 못했어요. 다시 시도해주세요.')
        } finally {
            setUpdating(false)
        }
    }
    async function handleDelete(id) {
        if (deleting || updating || editSaving) {
            return
        }

        setDeleting(true)
        setActionError('')

        try {
            await deleteTodo(id)
        } catch {
            setActionError('삭제하지 못했어요. 잠시 후 다시 시도해주세요.')
        } finally {
            setDeleting(false)
        }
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

    async function handleEditSave(event, id) {
        event.preventDefault()

        if (editSaving) {
            return
        }

        const trimmedTitle = editTitle.trim()

        if (!trimmedTitle) {
            setEditError('할 일을 입력해주세요.')
            return
        }

        setEditSaving(true)
        setEditError('')

        try {
            await updateTodo(id, {
                title: trimmedTitle,
            })

            handleEditCancel()
        } catch {
            setEditError('수정하지 못했어요. 잠시 후 다시 시도해주세요.')
        } finally {
            setEditSaving(false)
        }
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
                submitting={saving}
            />

            <p>입력 미리보기: {title || '아직 입력하지 않았어요.'}</p>

            <h2>할 일 목록 ({todos.length}개)</h2>
            {updating && (
                <Loading message="완료 상태를 저장하는 중이에요..." />
            )}

            {deleting && (
                <Loading message="할 일을 삭제하는 중이에요..." />
            )}

            {actionError && (
                <ErrorState message={actionError} />
            )}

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
                                    submitting={editSaving}
                                />
                            ) : (
                                <TodoItem
                                    todo={todo}
                                    onToggle={handleToggle}
                                    onEdit={handleEditStart}
                                    onDelete={handleDelete}
                                    disabled={updating || deleting || editSaving}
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