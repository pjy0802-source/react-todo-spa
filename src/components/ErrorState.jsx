function ErrorState({ id, message }) {
  return (
    <p id={id} role="alert">
      {message}
    </p>
  )
}

export default ErrorState