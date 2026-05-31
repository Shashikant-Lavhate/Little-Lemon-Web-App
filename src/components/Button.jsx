export default function Button({
  type = 'button',
  children,
  variant = 'primary',
  disabled = false,
  isLoading = false,
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      className={`btn btn--${variant} ${className}`.trim()}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {isLoading ? 'Submitting…' : children}
    </button>
  )
}
