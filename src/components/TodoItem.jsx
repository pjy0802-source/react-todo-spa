import { Link } from 'react-router-dom'
import Button from './Button'

function TodoItem({
    todo,
    onToggle,
    onEdit,
    onDelete,
    disabled = false,
}) {
    return (
        <div>
            <label>
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo.id)}
                    disabled={disabled}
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

            <Button
                type="button"
                onClick={() => onEdit(todo)}
                disabled={disabled}
            >
                수정
            </Button>

            <Button
                type="button"
                onClick={() => onDelete(todo.id)}
                disabled={disabled}
            >
                삭제
            </Button>
        </div>
    )
}

export default TodoItem