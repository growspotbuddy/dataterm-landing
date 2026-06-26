import TerminalLayout from '../../components/TerminalLayout'

export default function PricingPage() {
  return (
    <TerminalLayout sessionLabel="pricing" activeNav="pricing">
      <section style={{ padding: '40px 48px 48px' }}>

        <div style={{ fontSize: 11, color: '#3a3a3d', marginBottom: 32, letterSpacing: '0.04em' }}>
          {'// ─── pricing ───────────────────────────────────────'}
        </div>

        <div style={{ fontSize: 12.5, lineHeight: 1.8 }}>

          <div style={{ marginBottom: 28 }}>
            <span style={{ fontSize: 36, fontWeight: 700, color: '#f0ede8', letterSpacing: '-0.01em' }}>$599</span>
            <span style={{ color: '#2a2a2d', fontSize: 14, margin: '0 8px' }}>/</span>
            <span style={{ color: '#6e6b65', fontSize: 13 }}>month</span>
            <div style={{ color: '#4a4a4d', fontSize: 12, marginTop: 6 }}>unlimited &mdash; no credits, no overage</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 32 }}>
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

          <div style={{ borderTop: '1px solid #1c1c22', paddingTop: 24 }}>
            <div style={{ color: '#3a3a3d', fontSize: 11, marginBottom: 10 }}>&gt; dataterm plan --show</div>
            <div style={{ paddingLeft: 16, color: '#6e6b65', fontSize: 12, marginBottom: 6 }}>current: free-beta</div>
            <div style={{ paddingLeft: 16, fontSize: 12, display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{ color: '#6e6b65' }}>upgrade: $599/mo &rarr;</span>
              <a href="#" style={{
                display: 'inline-flex', alignItems: 'center',
                background: '#c8541a', color: '#fff',
                fontFamily: 'inherit',
                fontSize: 12, fontWeight: 600,
                padding: '8px 20px', borderRadius: 4,
                textDecoration: 'none', letterSpacing: '0.04em',
              }}>
                &gt; GET API ACCESS
              </a>
            </div>
          </div>

        </div>

      </section>
    </TerminalLayout>
  )
}
