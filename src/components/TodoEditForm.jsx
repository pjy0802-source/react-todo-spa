import Input from './Input'
import Button from './Button'
import ErrorState from './ErrorState'

function TodoEditForm({
  todoId,
  value,
  error,
  onChange,
  onSubmit,
  onCancel,
  submitting = false,
}) {
  return (
    <form onSubmit={onSubmit}>
      <label htmlFor={`edit-${todoId}`}>할 일 수정</label>

      <Input
        id={`edit-${todoId}`}
        value={value}
        onChange={onChange}
        invalid={Boolean(error)}
        describedBy={error ? 'edit-error' : undefined}
      />

      {error && (
        <ErrorState id="edit-error" message={error} />
      )}

      <Button type="submit" disabled={submitting}>
        {submitting ? '저장 중...' : '저장'}
      </Button>

      <Button
        type="button"
        onClick={onCancel}
        disabled={submitting}
      >
        취소
      </Button>
    </form>
  )
}

export default TodoEditForm