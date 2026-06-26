import TerminalLayout from '../../components/TerminalLayout'

export default function DocsPage() {
  return (
    <TerminalLayout sessionLabel="get started" activeNav="docs">
      <section style={{ padding: '40px 48px 48px' }}>

        <div style={{ fontSize: 11, color: '#3a3a3d', marginBottom: 32, letterSpacing: '0.04em' }}>
          {'// ─── get started ───────────────────────────────────'}
        </div>

        <div style={{ fontSize: 12.5, lineHeight: 1.8 }}>

          <div style={{ marginBottom: 24 }}>
            <div style={{ color: '#3a3a3d', fontSize: 11, marginBottom: 6 }}>&gt; dataterm --version</div>
            <div style={{ paddingLeft: 16, color: '#6e6b65', fontSize: 12 }}>dataterm v0.9.0-beta &middot; 400M+ domains indexed</div>
          </div>

          <div style={{ color: '#3a3a3d', fontSize: 11, marginBottom: 20 }}>{'// join the closed beta'}</div>

          <div style={{ display: 'flex', gap: 14, marginBottom: 36, flexWrap: 'wrap' }}>
            <a href="#" style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              background: '#c8541a', color: '#fff',
              fontFamily: 'inherit',
              fontSize: 13, fontWeight: 600,
              padding: '11px 22px', borderRadius: 4,
              textDecoration: 'none', letterSpacing: '0.04em',
            }}>
              &gt; JOIN CLOSED BETA
            </a>
            <a href="#" style={{
              display: 'inline-flex', alignItems: 'center',
              fontSize: 12, color: '#4a4a4d',
              textDecoration: 'none', letterSpacing: '0.03em',
              border: '1px solid #1c1c22',
              padding: '11px 18px', borderRadius: 4,
            }}>
              read the docs &rarr;
            </a>
          </div>

          <div style={{ color: '#3a3a3d', fontSize: 11, marginBottom: 12 }}>{'// integration (2 minutes)'}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingLeft: 16 }}>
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

          <div style={{ color: '#3a3a3d', fontSize: 11, marginTop: 28 }}>
            {'// ──────────────────────────────────────────────────'}
          </div>

        </div>

      </section>
    </TerminalLayout>
  )
}
