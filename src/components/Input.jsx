function Input({
  id,
  value,
  onChange,
  placeholder,
  invalid = false,
  describedBy,
}) {
  return (
    <input
      id={id}
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      aria-invalid={invalid}
      aria-describedby={describedBy}
    />
  )
}

export default Input