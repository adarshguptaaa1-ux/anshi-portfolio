export default function Container({ children, className = '' }) {
  return (
    <div
      className={className}
      style={{
        maxWidth: 'var(--max-width)',
        marginInline: 'auto',
        paddingInline: 'var(--page-px)',
        width: '100%',
      }}
    >
      {children}
    </div>
  )
}
