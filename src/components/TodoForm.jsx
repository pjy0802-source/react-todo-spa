import Input from './Input'
import Button from './Button'
import ErrorState from './ErrorState'

function TodoForm({ value, error, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="todo-title">할 일</label>

      <Input
        id="todo-title"
        value={value}
        onChange={onChange}
        placeholder="예: React 공부하기"
        invalid={Boolean(error)}
        describedBy={error ? 'title-error' : undefined}
      />

      {error && (
        <ErrorState id="title-error" message={error} />
      )}

      <Button type="submit">추가</Button>
    </form>
  )
}

export default TodoForm