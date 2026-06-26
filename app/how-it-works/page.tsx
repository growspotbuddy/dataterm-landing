import TerminalLayout from '../../components/TerminalLayout'

export default function HowItWorksPage() {
  return (
    <TerminalLayout sessionLabel="how it works" activeNav="how-it-works">
      <section style={{ padding: '40px 48px 48px' }}>

        <div style={{ fontSize: 11, color: '#3a3a3d', marginBottom: 28, letterSpacing: '0.04em' }}>
          {'// ─── how it works ──────────────────────────────────'}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="how-grid">

          <div style={{ border: '1px solid #1c1c22', borderRadius: 6, padding: '28px 26px', background: 'rgba(12,12,14,0.8)' }}>
            <div style={{ fontSize: 11, color: '#c8541a', marginBottom: 18, letterSpacing: '0.06em' }}>{'// step 1 — search any company on the web'}</div>
            <div style={{ fontSize: 12.5, lineHeight: 1.7 }}>
              <div style={{ color: '#c8541a', fontWeight: 600 }}>&gt; dataterm search</div>
              <div style={{ paddingLeft: 16, color: '#6e6b65' }}>--tech <span style={{ color: '#bab6b0' }}>&quot;stripe payments&quot;</span></div>
              <div style={{ paddingLeft: 16, color: '#6e6b65' }}>--country <span style={{ color: '#bab6b0' }}>US</span></div>
              <div style={{ height: 12 }} />
              <div style={{ color: '#6e6b65' }}>&#x27F3; Querying 400M domain index...</div>
              <div style={{ height: 6 }} />
              <div style={{ color: '#7ab87a', fontWeight: 600 }}>&#x2713; Found 20 results in 0.3s</div>
              <div style={{ color: '#5a5a60', paddingLeft: 16 }}>stripe.com, paddle.com...</div>
            </div>
          </div>

          <div style={{ border: '1px solid #1c1c22', borderRadius: 6, padding: '28px 26px', background: 'rgba(12,12,14,0.8)' }}>
            <div style={{ fontSize: 11, color: '#c8541a', marginBottom: 18, letterSpacing: '0.06em' }}>{'// step 2 — fetch live pricing HTML'}</div>
            <div style={{ fontSize: 12.5, lineHeight: 1.7 }}>
              <div style={{ color: '#c8541a', fontWeight: 600 }}>&gt; dataterm fetch-pricing</div>
              <div style={{ paddingLeft: 16, color: '#6e6b65' }}>--domain <span style={{ color: '#bab6b0' }}>stripe.com</span></div>
              <div style={{ height: 12 }} />
              <div style={{ color: '#7ab87a', fontWeight: 600 }}>&#x2713; Retrieved /pricing</div>
              <div style={{ color: '#5a5a60', paddingLeft: 16 }}>3 tiers: Starter &middot; Growth</div>
              <div style={{ color: '#5a5a60', paddingLeft: 16 }}>&middot; Enterprise</div>
            </div>
          </div>

          <div style={{ border: '1px solid #1c1c22', borderRadius: 6, padding: '28px 26px', background: 'rgba(12,12,14,0.8)' }}>
            <div style={{ fontSize: 11, color: '#c8541a', marginBottom: 18, letterSpacing: '0.06em' }}>{'// step 3 — plug into your AI agent'}</div>
            <div style={{ fontSize: 11.5, lineHeight: 1.7 }}>
              <div style={{ color: '#6e6b65', marginBottom: 4 }}>use_mcp_tool(</div>
              <div style={{ paddingLeft: 16, color: '#bab6b0' }}>&quot;dataterm&quot;,</div>
              <div style={{ paddingLeft: 16, color: '#bab6b0' }}>&quot;search&quot;,</div>
              <div style={{ paddingLeft: 16, color: '#5a5a60' }}>{'{\"tech\": \"stripe\"}'}</div>
              <div style={{ color: '#6e6b65' }}>)</div>
              <div style={{ height: 8 }} />
              <div style={{ color: '#3a3a3d', fontSize: 11 }}>{'// returns structured JSON'}</div>
              <div style={{ color: '#3a3a3d', fontSize: 11 }}>{'// ready for outreach'}</div>
            </div>
          </div>

        </div>

      </section>
    </TerminalLayout>
  )
}
