import Container from './Container'

const FOOTER_LINKS = [
  { label: 'About',        href: '#about' },
  { label: 'Services',     href: '#services' },
  { label: 'Portfolio',    href: '#portfolio' },
  { label: 'Contact',      href: '#contact' },
]

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      style={{
        backgroundColor: 'var(--color-dark)',
        borderTop: '1px solid rgba(222,215,206,0.1)',
        paddingBlock: '3rem',
      }}
    >
      <Container>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.5rem',
              fontWeight: 400,
              color: 'var(--color-ivory)',
              letterSpacing: '0.04em',
            }}
          >
            Anshi Gupta
          </span>

          <nav aria-label="Footer navigation">
            <ul
              role="list"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1.5rem',
                listStyle: 'none',
                justifyContent: 'center',
              }}
            >
              {FOOTER_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      minHeight: '44px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.72rem',
                      fontWeight: 500,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'rgba(245,240,232,0.5)',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={e => (e.target.style.color = 'var(--color-gold)')}
                    onMouseLeave={e => (e.target.style.color = 'rgba(245,240,232,0.5)')}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.75rem',
              color: 'rgba(245,240,232,0.3)',
              letterSpacing: '0.06em',
            }}
          >
            © {new Date().getFullYear()} Anshi Gupta. All rights reserved.
          </span>
        </div>
      </Container>
    </footer>
  )
}
