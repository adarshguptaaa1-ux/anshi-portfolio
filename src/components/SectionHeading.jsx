export default function SectionHeading({
  eyebrow,
  heading,
  description,
  align = 'left',
  light = false,
}) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex flex-col gap-4 ${alignClass}`}>
      {eyebrow && (
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--color-gold)',
          }}
        >
          {eyebrow}
        </span>
      )}

      <h2
        style={{
          fontFamily: 'var(--font-serif)',
          fontWeight: 400,
          color: light ? 'var(--color-ivory)' : 'var(--color-text)',
        }}
      >
        {heading}
      </h2>

      {description && (
        <p
          style={{
            maxWidth: '52ch',
            color: light ? 'rgba(245,240,232,0.65)' : 'var(--color-text-muted)',
          }}
        >
          {description}
        </p>
      )}

      <span
        className="divider"
        style={{ alignSelf: align === 'center' ? 'center' : 'flex-start' }}
      />
    </div>
  )
}
