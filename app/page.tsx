'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'

const TypewriterDemo = dynamic(() => import('../components/TypewriterDemo'), {
  ssr: false,
  loading: () => (
    <div style={{ color: '#6e6b65', fontSize: 13 }}>
      {'> '}<span className="cursor-block" />
    </div>
  ),
})

export default function Home() {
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
          <span style={{ fontSize: 14, fontWeight: 700, color: '#c8541a', letterSpacing: '0.06em' }}>dataterm</span>
          <span style={{ color: '#2a2a2d', margin: '0 8px' }}>/</span>
          <span style={{ color: '#3a3a3d', fontWeight: 400, fontSize: 12 }}>MCP lead-data</span>
        </div>
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          {[
            { label: 'how it works', href: '/how-it-works' },
            { label: 'pricing', href: '/pricing' },
            { label: 'our data', href: '/our-data' },
            { label: 'docs', href: '/docs' },
          ].map(link => (
            <Link key={link.href} href={link.href} style={{ fontSize: 12, color: '#4a4a4d', textDecoration: 'none', letterSpacing: '0.04em' }}>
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
            dataterm console &nbsp;&middot;&nbsp; active session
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

        {/* Console body — hero only, no scroll needed */}
        <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>

          {/* Ambient glow */}
          <div style={{
            position: 'absolute', left: '50%', top: '40%',
            transform: 'translate(-50%, -50%)',
            width: 900, height: 500,
            background: 'radial-gradient(ellipse at center, rgba(200,84,26,0.04) 0%, transparent 60%)',
            pointerEvents: 'none', zIndex: 0,
          }} />

          {/* Two-column hero grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, height: '100%', position: 'relative', zIndex: 1 }} className="hero-grid">

            {/* Left column — main */}
            <div style={{ padding: '40px 40px 32px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ marginBottom: 26 }}>
                <div style={{ fontSize: 12, color: '#c8541a', letterSpacing: '0.02em', lineHeight: 1.4 }}>
                  {'// ────────────────────────────────────'}
                </div>
                <span style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.1, color: '#f0ede8', letterSpacing: '-0.01em', display: 'block', margin: '10px 0 6px' }}>
                  Find any Company<br /><em style={{ fontStyle: 'normal', color: '#c8541a' }}>on the Web.</em>
                </span>
                <span style={{ fontSize: 13, color: '#c8541a', display: 'block', letterSpacing: '0.02em', marginBottom: 4 }}>
                  {'// web-scale B2B discovery for AI agencies'}
                </span>
                <span style={{ fontSize: 12, color: '#4a4a4d', letterSpacing: '0.02em', lineHeight: 1.5 }}>
                  {'// footprint search + pricing HTML — one MCP call'}
                </span>
                <div style={{ fontSize: 12, color: '#c8541a', letterSpacing: '0.02em', lineHeight: 1.4, marginTop: 4 }}>
                  {'// ────────────────────────────────────'}
                </div>
              </div>
              <div style={{ marginTop: 20 }}>
                <TypewriterDemo />
              </div>
            </div>

            {/* Right column — pricing panel */}
            <div style={{ padding: '40px 44px 40px', borderLeft: '1px solid #1c1c22', display: 'flex', flexDirection: 'column' }}>

              <div style={{ fontSize: 11, color: '#c8541a', letterSpacing: '0.04em', marginBottom: 20, opacity: 0.6 }}>
                {'// ─── pricing ───────────────────────────────────────'}
              </div>

              <div style={{ fontSize: 11, color: '#c8541a', letterSpacing: '0.04em', marginBottom: 18, opacity: 0.5 }}>
                {'// closed beta'}
              </div>

              <div style={{ marginBottom: 6 }}>
                <span style={{ fontSize: 36, fontWeight: 700, color: '#f0ede8', letterSpacing: '-0.01em' }}>$599</span>
                <span style={{ color: '#3a3a3d', fontSize: 14, margin: '0 6px' }}>/</span>
                <span style={{ color: '#6e6b65', fontSize: 14 }}>month</span>
              </div>

              <div style={{ fontSize: 12, color: '#3a3a3d', letterSpacing: '0.02em', marginBottom: 20 }}>
                {'// unlimited — no credits, no overage'}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 28 }}>
                {[
                  'unlimited searches',
                  'domain footprint search',
                  'pricing HTML live-fetch (Pro)',
                  'lookalike / similar-company',
                  'MCP-native · Claude Code ready',
                ].map((feature, i) => (
                  <div key={i} style={{ fontSize: 13, color: '#7ab87a', lineHeight: 1.5 }}>
                    &#x2713;&nbsp; {feature}
                  </div>
                ))}
              </div>

              <div style={{ fontSize: 12, color: '#3a3a3d', marginBottom: 14 }}>
                &gt; dataterm plan --upgrade
              </div>

              <div>
                <a href="/pricing" style={{
                  display: 'inline-flex', alignItems: 'center',
                  background: '#c8541a', color: '#fff',
                  fontFamily: 'inherit',
                  fontSize: 13, fontWeight: 600,
                  padding: '10px 22px', borderRadius: 4,
                  textDecoration: 'none', letterSpacing: '0.04em',
                }}>
                  &gt; GET API ACCESS
                </a>
              </div>

            </div>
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
