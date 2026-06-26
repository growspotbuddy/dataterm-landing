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

            {/* Right column — dimmed second session */}
            <div style={{ padding: '40px 38px 32px', borderLeft: '1px solid #141418', opacity: 0.38, overflow: 'hidden' }}>
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 12, color: '#2a2a30', lineHeight: 1.4 }}>{'// ────────────────────────────────────'}</div>
                <div style={{ fontSize: 12, color: '#2a2a30', lineHeight: 1.4, marginTop: 3 }}>{'// session-2 · fetch-pricing + lookalike'}</div>
                <div style={{ fontSize: 12, color: '#2a2a30', lineHeight: 1.4 }}>{'// ────────────────────────────────────'}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 1, fontSize: 13.5, lineHeight: 1.5 }}>
                <span style={{ color: '#5a2a0d', marginRight: 10, fontWeight: 600 }}>&gt;</span>
                <span style={{ color: '#2a2a2d' }}>dataterm fetch-pricing</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 1, fontSize: 13.5, lineHeight: 1.5, paddingLeft: 22 }}>
                <span style={{ color: '#6e6b65' }}>--domain</span>
                <span style={{ color: '#bab6b0' }}>&nbsp;notion.so</span>
              </div>

              <div style={{ height: 12 }} />

              <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 1, fontSize: 13.5, lineHeight: 1.5 }}>
                <span style={{ color: '#3a5a3a', fontWeight: 600 }}>&#x2713;&nbsp; Retrieved /pricing &mdash; 3 tiers found</span>
              </div>

              <div style={{ height: 8 }} />

              <div style={{ fontSize: 12.5, lineHeight: 1.65, paddingLeft: 20, color: '#2a2a2d', opacity: 0.6 }}>
                <div>{'<section class="pricing">'}</div>
                <div>&nbsp;&nbsp;{'<div class="plan">'}</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;Free &nbsp;&middot;&nbsp; Plus $10 &nbsp;&middot;&nbsp; Business $20</div>
                <div>&nbsp;&nbsp;{'</div>'}</div>
                <div>{'</section>'}</div>
              </div>

              <div style={{ height: 18 }} />

              <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 1, fontSize: 13.5, lineHeight: 1.5 }}>
                <span style={{ color: '#5a2a0d', marginRight: 10, fontWeight: 600 }}>&gt;</span>
                <span style={{ color: '#2a2a2d' }}>dataterm lookalike --seed notion.so --limit 50</span>
              </div>

              <div style={{ height: 12 }} />

              <div style={{ display: 'flex', alignItems: 'center', gap: 9, color: '#2a2a2d', fontSize: 13, opacity: 0.4, marginBottom: 8 }}>
                <span style={{ color: '#5a2a0d', display: 'inline-block' }}>&#x27F3;</span>
                <span>Matching web footprint signals&hellip;</span>
              </div>

              {[
                { idx: '01', domain: 'coda.io', cat: 'productivity', rel: 'sim 0.94' },
                { idx: '02', domain: 'craft.do', cat: 'productivity', rel: 'sim 0.89' },
                { idx: '03', domain: 'slite.com', cat: 'docs · teams', rel: 'sim 0.85' },
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: 1, fontSize: 13, opacity: 0.4 }}>
                  <span style={{ color: '#2e2e35', flex: '0 0 28px', fontSize: 11 }}>{r.idx}</span>
                  <span style={{ color: '#3a5a3a', fontWeight: 600, flex: '0 0 160px' }}>{r.domain}</span>
                  <span style={{ color: '#5a5a60', flex: '0 0 140px', fontSize: 12.5 }}>{r.cat}</span>
                  <span style={{ color: '#2e2e35', fontSize: 11.5 }}>{r.rel}</span>
                </div>
              ))}

              <div style={{ color: '#2e2e35', fontSize: 12, fontStyle: 'italic', paddingLeft: 28, opacity: 0.4, marginTop: 2 }}>
                &hellip; 47 more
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
