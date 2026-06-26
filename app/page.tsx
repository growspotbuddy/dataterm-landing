'use client'

import dynamic from 'next/dynamic'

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
          {['pricing', 'how it works', 'our data', 'docs'].map(link => (
            <a key={link} href={`#${link.replace(/ /g, '-')}`} style={{ fontSize: 12, color: '#4a4a4d', textDecoration: 'none', letterSpacing: '0.04em' }}>
              {link}
            </a>
          ))}
          <a href="#beta" style={{
            fontSize: 12, fontWeight: 600, color: '#e8e4df',
            background: 'rgba(200,84,26,0.12)',
            border: '1px solid rgba(200,84,26,0.28)',
            padding: '6px 14px', borderRadius: 4,
            textDecoration: 'none', letterSpacing: '0.04em',
          }}>
            join closed beta &rarr;
          </a>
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

          {/* SECTION 1: HERO */}
          <section style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }} className="hero-grid">

              {/* Left column */}
              <div style={{ padding: '28px 42px 20px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ marginBottom: 22 }}>
                  <div style={{ fontSize: 12, color: '#c8541a', letterSpacing: '0.02em', lineHeight: 1.4 }}>
                    {'// ─────────────────────────────────────────────────'}
                  </div>
                  <span style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.1, color: '#f0ede8', letterSpacing: '-0.01em', display: 'block', margin: '6px 0 4px' }}>
                    Find any Company<br /><em style={{ fontStyle: 'normal', color: '#c8541a' }}>on the Web.</em>
                  </span>
                  <span style={{ fontSize: 13, color: '#c8541a', display: 'block', letterSpacing: '0.02em', marginBottom: 2 }}>
                    {'// web-scale B2B discovery for AI agencies'}
                  </span>
                  <span style={{ fontSize: 12, color: '#4a4a4d', letterSpacing: '0.02em', lineHeight: 1.5 }}>
                    {'// footprint search + pricing HTML — one MCP call'}
                  </span>
                  <div style={{ fontSize: 12, color: '#c8541a', letterSpacing: '0.02em', lineHeight: 1.4, marginTop: 2 }}>
                    {'// ─────────────────────────────────────────────────'}
                  </div>
                </div>
                <TypewriterDemo />
              </div>

              {/* Right column — dimmed second session */}
              <div style={{ padding: '28px 38px 20px', borderLeft: '1px solid #141418', opacity: 0.38 }}>
                <div style={{ marginBottom: 22 }}>
                  <div style={{ fontSize: 12, color: '#2a2a30', lineHeight: 1.4 }}>{'// ─────────────────────────────────────────────────'}</div>
                  <div style={{ fontSize: 12, color: '#2a2a30', lineHeight: 1.4, marginTop: 3 }}>{'// session-2 · fetch-pricing + lookalike'}</div>
                  <div style={{ fontSize: 12, color: '#2a2a30', lineHeight: 1.4 }}>{'// ─────────────────────────────────────────────────'}</div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 1, fontSize: 13.5, lineHeight: 1.5 }}>
                  <span style={{ color: '#5a2a0d', marginRight: 10, fontWeight: 600 }}>&gt;</span>
                  <span style={{ color: '#2a2a2d' }}>dataterm fetch-pricing</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 1, fontSize: 13.5, lineHeight: 1.5, paddingLeft: 22 }}>
                  <span style={{ color: '#6e6b65' }}>--domain</span>
                  <span style={{ color: '#bab6b0' }}>&nbsp;notion.so</span>
                </div>

                <div style={{ height: 10 }} />

                <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 1, fontSize: 13.5, lineHeight: 1.5 }}>
                  <span style={{ color: '#3a5a3a', fontWeight: 600 }}>&#x2713;&nbsp; Retrieved /pricing &mdash; 3 tiers found</span>
                </div>

                <div style={{ height: 5 }} />

                <div style={{ fontSize: 12.5, lineHeight: 1.65, paddingLeft: 20, color: '#2a2a2d', opacity: 0.6 }}>
                  <div>{'<section class="pricing">'}</div>
                  <div>&nbsp;&nbsp;{'<h2>Plans</h2>'}</div>
                  <div>&nbsp;&nbsp;{'<div class="plan">'}</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;Free &nbsp;&middot;&nbsp; Plus $10 &nbsp;&middot;&nbsp; Business $20</div>
                  <div>&nbsp;&nbsp;{'</div>'}</div>
                  <div>{'</section>'}</div>
                </div>

                <div style={{ height: 10 }} />

                <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 1, fontSize: 13.5, lineHeight: 1.5 }}>
                  <span style={{ color: '#5a2a0d', marginRight: 10, fontWeight: 600 }}>&gt;</span>
                  <span style={{ color: '#2a2a2d' }}>dataterm lookalike</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 1, fontSize: 13.5, lineHeight: 1.5, paddingLeft: 22 }}>
                  <span style={{ color: '#6e6b65' }}>--seed</span>
                  <span style={{ color: '#bab6b0' }}>&nbsp;notion.so</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 1, fontSize: 13.5, lineHeight: 1.5, paddingLeft: 22 }}>
                  <span style={{ color: '#6e6b65' }}>--limit</span>
                  <span style={{ color: '#bab6b0' }}>&nbsp;50</span>
                </div>

                <div style={{ height: 10 }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: 9, color: '#2a2a2d', fontSize: 13, opacity: 0.4, marginBottom: 1 }}>
                  <span style={{ color: '#5a2a0d', display: 'inline-block' }}>&#x27F3;</span>
                  <span>Matching web footprint signals&hellip;</span>
                </div>

                <div style={{ height: 10 }} />

                {[
                  { idx: '01', domain: 'coda.io', cat: 'productivity', rel: 'sim 0.94' },
                  { idx: '02', domain: 'craft.do', cat: 'productivity', rel: 'sim 0.89' },
                  { idx: '03', domain: 'slite.com', cat: 'docs · teams', rel: 'sim 0.85' },
                ].map((r, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: 1, fontSize: 13, opacity: 0.4 }}>
                    <span style={{ color: '#2e2e35', flex: '0 0 28px', fontSize: 11 }}>{r.idx}</span>
                    <span style={{ color: '#3a5a3a', fontWeight: 600, flex: '0 0 190px' }}>{r.domain}</span>
                    <span style={{ color: '#5a5a60', flex: '0 0 180px', fontSize: 12.5 }}>{r.cat}</span>
                    <span style={{ color: '#2e2e35', fontSize: 11.5 }}>{r.rel}</span>
                  </div>
                ))}

                <div style={{ color: '#2e2e35', fontSize: 12, fontStyle: 'italic', paddingLeft: 28, opacity: 0.4 }}>
                  &hellip; 47 more
                </div>
              </div>
            </div>
          </section>

          {/* SEPARATOR */}
          <div style={{ borderTop: '1px solid #141418', padding: '8px 42px', color: '#3a3a3d', fontSize: 11 }}>
            {'// ─── how it works ──────────────────────────────────'}
          </div>

          {/* SECTION 2: HOW IT WORKS */}
          <section id="how-it-works" style={{ padding: '24px 42px 32px', position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }} className="how-grid">

              <div style={{ border: '1px solid #1c1c22', borderRadius: 6, padding: '18px 20px', background: 'rgba(12,12,14,0.8)' }}>
                <div style={{ fontSize: 11, color: '#c8541a', marginBottom: 12, letterSpacing: '0.06em' }}>{'// step 1 — search any company on the web'}</div>
                <div style={{ fontSize: 12.5, lineHeight: 1.6 }}>
                  <div style={{ color: '#c8541a', fontWeight: 600 }}>&gt; dataterm search</div>
                  <div style={{ paddingLeft: 16, color: '#6e6b65' }}>--tech <span style={{ color: '#bab6b0' }}>&quot;stripe payments&quot;</span></div>
                  <div style={{ paddingLeft: 16, color: '#6e6b65' }}>--country <span style={{ color: '#bab6b0' }}>US</span></div>
                  <div style={{ height: 8 }} />
                  <div style={{ color: '#6e6b65' }}>&#x27F3; Querying 400M domain index...</div>
                  <div style={{ height: 4 }} />
                  <div style={{ color: '#7ab87a', fontWeight: 600 }}>&#x2713; Found 20 results in 0.3s</div>
                  <div style={{ color: '#5a5a60', paddingLeft: 16 }}>stripe.com, paddle.com...</div>
                </div>
              </div>

              <div style={{ border: '1px solid #1c1c22', borderRadius: 6, padding: '18px 20px', background: 'rgba(12,12,14,0.8)' }}>
                <div style={{ fontSize: 11, color: '#c8541a', marginBottom: 12, letterSpacing: '0.06em' }}>{'// step 2 — fetch live pricing HTML'}</div>
                <div style={{ fontSize: 12.5, lineHeight: 1.6 }}>
                  <div style={{ color: '#c8541a', fontWeight: 600 }}>&gt; dataterm fetch-pricing</div>
                  <div style={{ paddingLeft: 16, color: '#6e6b65' }}>--domain <span style={{ color: '#bab6b0' }}>stripe.com</span></div>
                  <div style={{ height: 8 }} />
                  <div style={{ color: '#7ab87a', fontWeight: 600 }}>&#x2713; Retrieved /pricing</div>
                  <div style={{ color: '#5a5a60', paddingLeft: 16 }}>3 tiers: Starter &middot; Growth</div>
                  <div style={{ color: '#5a5a60', paddingLeft: 16 }}>&middot; Enterprise</div>
                </div>
              </div>

              <div style={{ border: '1px solid #1c1c22', borderRadius: 6, padding: '18px 20px', background: 'rgba(12,12,14,0.8)' }}>
                <div style={{ fontSize: 11, color: '#c8541a', marginBottom: 12, letterSpacing: '0.06em' }}>{'// step 3 — plug into your AI agent'}</div>
                <div style={{ fontSize: 11.5, lineHeight: 1.6 }}>
                  <div style={{ color: '#6e6b65', marginBottom: 4 }}>use_mcp_tool(</div>
                  <div style={{ paddingLeft: 16, color: '#bab6b0' }}>&quot;dataterm&quot;,</div>
                  <div style={{ paddingLeft: 16, color: '#bab6b0' }}>&quot;search&quot;,</div>
                  <div style={{ paddingLeft: 16, color: '#5a5a60' }}>{'{\"tech\": \"stripe\"}'}</div>
                  <div style={{ color: '#6e6b65' }}>)</div>
                  <div style={{ height: 4 }} />
                  <div style={{ color: '#3a3a3d', fontSize: 11 }}>{'// returns structured JSON'}</div>
                  <div style={{ color: '#3a3a3d', fontSize: 11 }}>{'// ready for outreach'}</div>
                </div>
              </div>
            </div>
          </section>

          {/* SEPARATOR */}
          <div style={{ borderTop: '1px solid #141418', padding: '8px 42px', color: '#3a3a3d', fontSize: 11 }}>
            {'// ─── what we index ─────────────────────────────────'}
          </div>

          {/* SECTION 3: OUR DATA */}
          <section id="our-data" style={{ padding: '24px 42px 32px', position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: 12.5, lineHeight: 1.8, color: '#d4cfc9' }}>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 32px', marginBottom: 24 }}>
                {([
                  ['400M+', 'domains indexed'],
                  ['~70%', 'US SaaS coverage'],
                  ['< 30d', 'data freshness (Standard tier)'],
                  ['real-time', 'live-fetch fallback (Pro tier)'],
                ] as [string, string][]).map(([val, label], i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                    <span style={{ color: '#f0ede8', fontWeight: 700, fontSize: 14 }}>{val}</span>
                    <span style={{ color: '#6e6b65' }}>{label}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 16 }}>
                <div style={{ color: '#3a3a3d', marginBottom: 6, fontSize: 11 }}>{'// sources'}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', gap: 24 }}>
                    <span style={{ color: '#c8541a', flex: '0 0 220px' }}>CC-MAIN-2026-25</span>
                    <span style={{ color: '#6e6b65' }}>Common Crawl (domain footprint, tech-stack)</span>
                  </div>
                  <div style={{ display: 'flex', gap: 24 }}>
                    <span style={{ color: '#c8541a', flex: '0 0 220px' }}>live-fetch proxy</span>
                    <span style={{ color: '#6e6b65' }}>pricing HTML, real-time verification</span>
                  </div>
                </div>
              </div>

              <div>
                <div style={{ color: '#3a3a3d', marginBottom: 6, fontSize: 11 }}>{'// coverage by tier'}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {([
                    ['tier 1 SaaS', 'Stripe, HubSpot, GitHub...', '90-95% hit rate'],
                    ['tier 2 mid', 'chargebee, recurly...', '50-70%'],
                    ['tier 3 emerging', 'new / smaller domains', '20-40%'],
                  ] as [string, string, string][]).map(([tier, example, rate], i) => (
                    <div key={i} style={{ display: 'flex', gap: 24 }}>
                      <span style={{ color: '#5a5a60', flex: '0 0 160px' }}>{tier}</span>
                      <span style={{ color: '#6e6b65', flex: '0 0 220px' }}>{example}</span>
                      <span style={{ color: '#7ab87a' }}>{rate}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* SEPARATOR */}
          <div style={{ borderTop: '1px solid #141418', padding: '8px 42px', color: '#3a3a3d', fontSize: 11 }}>
            {'// ─── pricing ───────────────────────────────────────'}
          </div>

          {/* SECTION 4: PRICING */}
          <section id="pricing" style={{ padding: '24px 42px 32px', position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: 12.5, lineHeight: 1.8 }}>
              <div style={{ marginBottom: 16 }}>
                <span style={{ fontSize: 28, fontWeight: 700, color: '#f0ede8', letterSpacing: '-0.01em' }}>$599</span>
                <span style={{ color: '#2a2a2d', fontSize: 14, margin: '0 6px' }}>/</span>
                <span style={{ color: '#6e6b65', fontSize: 13 }}>month</span>
                <div style={{ color: '#4a4a4d', fontSize: 12, marginTop: 2 }}>unlimited &mdash; no credits, no overage</div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 3, marginBottom: 20 }}>
                {[
                  'unlimited searches',
                  'domain footprint search (Standard)',
                  'pricing HTML live-fetch (Pro)',
                  'lookalike / similar-company search',
                  'MCP-native · Claude Code ready',
                  '30 API requests / minute',
                ].map((feature, i) => (
                  <div key={i} style={{ color: '#7ab87a', fontSize: 12.5 }}>
                    &#x2713; {feature}
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid #1c1c22', paddingTop: 16 }}>
                <div style={{ color: '#3a3a3d', fontSize: 11, marginBottom: 8 }}>&gt; dataterm plan --show</div>
                <div style={{ paddingLeft: 16, color: '#6e6b65', fontSize: 12, marginBottom: 4 }}>current: free-beta</div>
                <div style={{ paddingLeft: 16, fontSize: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ color: '#6e6b65' }}>upgrade: $599/mo &rarr;</span>
                  <a href="#beta" style={{
                    display: 'inline-flex', alignItems: 'center',
                    background: '#c8541a', color: '#fff',
                    fontFamily: 'inherit',
                    fontSize: 12, fontWeight: 600,
                    padding: '7px 16px', borderRadius: 4,
                    textDecoration: 'none', letterSpacing: '0.04em',
                  }}>
                    &gt; GET API ACCESS
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* SEPARATOR */}
          <div style={{ borderTop: '1px solid #141418', padding: '8px 42px', color: '#3a3a3d', fontSize: 11 }}>
            {'// ─── get started ───────────────────────────────────'}
          </div>

          {/* SECTION 5: CTA / DOCS */}
          <section id="beta" style={{ padding: '24px 42px 40px', position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: 12.5, lineHeight: 1.8 }}>

              <div style={{ marginBottom: 16 }}>
                <div style={{ color: '#3a3a3d', fontSize: 11, marginBottom: 4 }}>&gt; dataterm --version</div>
                <div style={{ paddingLeft: 16, color: '#6e6b65', fontSize: 12 }}>dataterm v0.9.0-beta &middot; 400M+ domains indexed</div>
              </div>

              <div style={{ color: '#3a3a3d', fontSize: 11, marginBottom: 16 }}>{'// join the closed beta'}</div>

              <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
                <a href="#" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 7,
                  background: '#c8541a', color: '#fff',
                  fontFamily: 'inherit',
                  fontSize: 13, fontWeight: 600,
                  padding: '10px 20px', borderRadius: 4,
                  textDecoration: 'none', letterSpacing: '0.04em',
                }}>
                  &gt; JOIN CLOSED BETA
                </a>
                <a href="#" style={{
                  display: 'inline-flex', alignItems: 'center',
                  fontSize: 12, color: '#4a4a4d',
                  textDecoration: 'none', letterSpacing: '0.03em',
                  border: '1px solid #1c1c22',
                  padding: '10px 16px', borderRadius: 4,
                }}>
                  read the docs &rarr;
                </a>
              </div>

              <div style={{ color: '#3a3a3d', fontSize: 11, marginBottom: 8 }}>{'// integration (2 minutes)'}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, paddingLeft: 16 }}>
                {([
                  ['Claude Code MCP', 'use_mcp_tool("dataterm", ...)'],
                  ['npm', 'npm install @dataterm/mcp'],
                  ['REST API', 'curl https://api.dataterm.io/search'],
                ] as [string, string][]).map(([label, code], i) => (
                  <div key={i} style={{ display: 'flex', gap: 24 }}>
                    <span style={{ color: '#5a5a60', flex: '0 0 140px', fontSize: 12 }}>{label}</span>
                    <span style={{ color: '#6e6b65', fontSize: 12 }}>{code}</span>
                  </div>
                ))}
              </div>

              <div style={{ color: '#3a3a3d', fontSize: 11, marginTop: 20 }}>
                {'// ──────────────────────────────────────────────────'}
              </div>
            </div>
          </section>

        </div>{/* /scrollable body */}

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
