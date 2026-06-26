import TerminalLayout from '../../components/TerminalLayout'

export default function OurDataPage() {
  return (
    <TerminalLayout sessionLabel="our data" activeNav="our-data">
      <section style={{ padding: '40px 48px 48px' }}>

        <div style={{ fontSize: 11, color: '#3a3a3d', marginBottom: 32, letterSpacing: '0.04em' }}>
          {'// ─── what we index ─────────────────────────────────'}
        </div>

        <div style={{ fontSize: 12.5, lineHeight: 1.8, color: '#d4cfc9' }}>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 40px', marginBottom: 36 }}>
            {([
              ['400M+', 'domains indexed'],
              ['~70%', 'US SaaS coverage'],
              ['< 30d', 'data freshness (Standard tier)'],
              ['real-time', 'live-fetch fallback (Pro tier)'],
            ] as [string, string][]).map(([val, label], i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <span style={{ color: '#f0ede8', fontWeight: 700, fontSize: 16 }}>{val}</span>
                <span style={{ color: '#6e6b65' }}>{label}</span>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 28 }}>
            <div style={{ color: '#3a3a3d', marginBottom: 10, fontSize: 11 }}>{'// sources'}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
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
            <div style={{ color: '#3a3a3d', marginBottom: 10, fontSize: 11 }}>{'// coverage by tier'}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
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
    </TerminalLayout>
  )
}
