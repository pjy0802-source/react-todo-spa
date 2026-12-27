import { Link, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'

function TodoDetailPage({ todos }) {
    const { id } = useParams()
    const todo = todos.find((item) => item.id === id)

    if (!todo) {
        return (
            <main className="app">
                <EmptyState message="해당 할 일을 찾을 수 없어요." />
                <Link to="/todos">목록으로 돌아가기</Link>
            </main>
        )
    }

    return (
        <main className="app">
            <PageHeader
                title={todo.title}
                description="선택한 할 일의 상세 정보입니다."
            />

            <p>상태: {todo.completed ? '완료' : '진행 중'}</p>
            <p>고유 번호: {todo.id}</p>

            <Link to={`/todos/${todo.id}/edit`}>수정하기</Link>
            {' | '}
            <Link to="/todos">목록으로 돌아가기</Link>
        </main>
    )
}

export default TodoDetailPage