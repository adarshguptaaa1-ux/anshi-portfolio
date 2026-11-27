const styles = {
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontFamily: 'var(--font-sans)',
    fontSize: '0.8rem',
    fontWeight: 500,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    cursor: 'pointer',
    border: 'none',
    textDecoration: 'none',
    transition: 'all 0.25s ease',
    minHeight: '44px',
    paddingInline: '2rem',
  },
  primary: {
    backgroundColor: 'var(--color-gold)',
    color: 'var(--color-white)',
  },
  outline: {
    backgroundColor: 'transparent',
    color: 'var(--color-text)',
    border: '1px solid var(--color-border)',
  },
  outlineLight: {
    backgroundColor: 'transparent',
    color: 'var(--color-ivory)',
    border: '1px solid rgba(245,240,232,0.35)',
  },
  text: {
    backgroundColor: 'transparent',
    color: 'var(--color-gold)',
    paddingInline: 0,
    minHeight: 'auto',
    letterSpacing: '0.1em',
  },
}

export default function Button({
  children,
  variant = 'primary',
  as: Tag = 'button',
  href,
  disabled = false,
  className = '',
  ...props
}) {
  const variantStyle = styles[variant] ?? styles.primary
  const combined = { ...styles.base, ...variantStyle }

  if (disabled) {
    combined.opacity = 0.45
    combined.cursor = 'not-allowed'
  }

  const El = href ? 'a' : Tag

  return (
    <El
      href={href}
      disabled={El === 'button' ? disabled : undefined}
      aria-disabled={disabled}
      style={combined}
      className={className}
      {...props}
    >
      {children}
    </El>
  )
}
