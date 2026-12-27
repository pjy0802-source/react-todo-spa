import { Link } from 'react-router-dom'
import Button from './Button'

function TodoItem({ todo, onToggle, onEdit, onDelete }) {
    return (
        <div>
            <label>
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo.id)}
                />

                <span
                    style={{
                        textDecoration: todo.completed ? 'line-through' : 'none',
                    }}
                >
                    <Link to={`/todos/${todo.id}`}>
                        {todo.title}
                    </Link>
                </span>
            </label>

            <Button type="button" onClick={() => onEdit(todo)}>
                수정
            </Button>

            <Button type="button" onClick={() => onDelete(todo.id)}>
                삭제
            </Button>
        </div>
    )
}

export default TodoItem