'use client'

import Link from 'next/link'

interface TerminalLayoutProps {
  children: React.ReactNode
  sessionLabel: string
  activeNav?: string
}

const NAV_LINKS = [
  { label: 'how it works', href: '/how-it-works', key: 'how-it-works' },
  { label: 'pricing', href: '/pricing', key: 'pricing' },
  { label: 'our data', href: '/our-data', key: 'our-data' },
  { label: 'docs', href: '/docs', key: 'docs' },
]

export default function TerminalLayout({ children, sessionLabel, activeNav }: TerminalLayoutProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', position: 'relative', zIndex: 1 }}>

      {/* NAV */}
      <nav style={{
        position: 'relative', zIndex: 20,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 44px',
        height: 46,
        borderBottom: '1px solid #141418',
        flexShrink: 0,
        background: '#07070a',
      }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Link href="/" style={{ fontSize: 14, fontWeight: 700, color: '#c8541a', letterSpacing: '0.06em', textDecoration: 'none' }}>dataterm</Link>
          <span style={{ color: '#2a2a2d', margin: '0 8px' }}>/</span>
          <span style={{ color: '#3a3a3d', fontWeight: 400, fontSize: 12 }}>MCP lead-data</span>
        </div>
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          {NAV_LINKS.map(link => (
            <Link
              key={link.key}
              href={link.href}
              style={{
                fontSize: 12,
                color: activeNav === link.key ? '#e8e4df' : '#4a4a4d',
                textDecoration: 'none',
                letterSpacing: '0.04em',
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/docs" style={{
            fontSize: 12, fontWeight: 600, color: '#e8e4df',
            background: 'rgba(200,84,26,0.12)',
            border: '1px solid rgba(200,84,26,0.28)',
            padding: '6px 14px', borderRadius: 4,
            textDecoration: 'none', letterSpacing: '0.04em',
          }}>
            join closed beta &rarr;
          </Link>
        </div>
      </nav>

      {/* CONSOLE FRAME */}
      <div style={{
        position: 'relative', zIndex: 1,
        flex: 1,
        margin: '8px 24px 10px',
        display: 'flex', flexDirection: 'column',
        background: '#0c0c0e',
        border: '1px solid #1c1c22',
        borderRadius: 8,
        overflow: 'hidden',
        boxShadow: '0 0 0 1px rgba(255,255,255,0.02), 0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.025)',
        minHeight: 0,
      }}>

        {/* Title bar */}
        <div style={{
          display: 'flex', alignItems: 'center',
          padding: '10px 16px',
          background: '#090909',
          borderBottom: '1px solid #181820',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', gap: 7 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28c840' }} />
          </div>
          <div style={{ flex: 1, textAlign: 'center', fontSize: 12, color: '#3e3e45', letterSpacing: '0.06em' }}>
            dataterm console &nbsp;&middot;&nbsp; {sessionLabel}
          </div>
          <div style={{
            fontSize: 10, color: '#c8541a',
            border: '1px solid rgba(200,84,26,0.25)',
            background: 'rgba(200,84,26,0.08)',
            padding: '2px 8px', borderRadius: 3,
            letterSpacing: '0.1em',
          }}>
            CLOSED BETA
          </div>
        </div>

        {/* Scrollable body */}
        <div style={{ flex: 1, overflowY: 'auto', position: 'relative' }}>

          {/* Ambient glow */}
          <div style={{
            position: 'absolute', left: '50%', top: '40%',
            transform: 'translate(-50%, -50%)',
            width: 900, height: 500,
            background: 'radial-gradient(ellipse at center, rgba(200,84,26,0.04) 0%, transparent 60%)',
            pointerEvents: 'none', zIndex: 0,
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            {children}
          </div>

        </div>

        {/* FIXED BOTTOM PROMPT BAR */}
        <div style={{
          borderTop: '1px solid #101015',
          padding: '9px 20px',
          display: 'flex', alignItems: 'center', gap: 12,
          background: '#080809',
          flexShrink: 0,
        }}>
          <span style={{ fontSize: 13, color: '#c8541a', fontWeight: 600, whiteSpace: 'nowrap' }}>dataterm-0 &gt;_</span>
          <span style={{ fontSize: 12, color: '#2a2a2d', flex: 1 }}>search for any company on the web&hellip;</span>
          <span style={{ fontSize: 11, color: '#1a1a1e' }}>TAB autocomplete &nbsp;&middot;&nbsp; CTRL+K commands</span>
        </div>

      </div>{/* /console */}

    </div>
  )
}
