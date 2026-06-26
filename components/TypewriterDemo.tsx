'use client'

import { useState, useEffect, useRef } from 'react'

const FLAGS = ['  --tech "stripe payments"', '  --country US', '  --limit 20']
const RESULTS = [
  { idx: '01', domain: 'stripe.com', cat: 'payments · B2B SaaS', rel: 'relevance 0.98' },
  { idx: '02', domain: 'paddle.com', cat: 'payments · SaaS', rel: 'relevance 0.91' },
  { idx: '03', domain: 'chargebee.com', cat: 'subscriptions', rel: 'relevance 0.88' },
  { idx: '04', domain: 'recurly.com', cat: 'billing', rel: 'relevance 0.82' },
  { idx: '05', domain: 'zuora.com', cat: 'revenue-ops', rel: 'relevance 0.79' },
  { idx: '06', domain: 'braintree.com', cat: 'payments', rel: 'relevance 0.77' },
]

interface AnimState {
  phase: 'typing-cmd' | 'typing-flags' | 'scanning' | 'found' | 'results' | 'done'
  cmdText: string
  flagsShown: number
  resultsShown: number
}

export default function TypewriterDemo() {
  const [state, setState] = useState<AnimState>({
    phase: 'typing-cmd',
    cmdText: '',
    flagsShown: 0,
    resultsShown: 0,
  })
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const schedule = (fn: () => void, delay: number) => {
      timerRef.current = setTimeout(fn, delay)
    }

    const fullCmd = '> dataterm search'

    function typeCmd(pos: number) {
      setState(s => ({ ...s, cmdText: fullCmd.slice(0, pos) }))
      if (pos < fullCmd.length) {
        schedule(() => typeCmd(pos + 1), 83)
      } else {
        schedule(() => {
          setState(s => ({ ...s, phase: 'typing-flags', flagsShown: 0 }))
          revealFlags(0)
        }, 300)
      }
    }

    function revealFlags(idx: number) {
      if (idx < FLAGS.length) {
        setState(s => ({ ...s, flagsShown: idx + 1 }))
        schedule(() => revealFlags(idx + 1), 250)
      } else {
        schedule(() => {
          setState(s => ({ ...s, phase: 'scanning' }))
          schedule(() => {
            setState(s => ({ ...s, phase: 'found' }))
            schedule(() => revealResults(0), 300)
          }, 900)
        }, 400)
      }
    }

    function revealResults(idx: number) {
      if (idx < RESULTS.length) {
        setState(s => ({ ...s, phase: 'results', resultsShown: idx + 1 }))
        schedule(() => revealResults(idx + 1), 120)
      } else {
        schedule(() => {
          setState(s => ({ ...s, phase: 'done' }))
          schedule(() => {
            setState({
              phase: 'typing-cmd',
              cmdText: '',
              flagsShown: 0,
              resultsShown: 0,
            })
            typeCmd(0)
          }, 2000)
        }, 500)
      }
    }

    typeCmd(0)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const showFlags = state.phase !== 'typing-cmd'
  const showScanning = ['scanning', 'found', 'results', 'done'].includes(state.phase)
  const showFound = ['found', 'results', 'done'].includes(state.phase)
  const showResults = ['results', 'done'].includes(state.phase)

  return (
    <div style={{ fontFamily: 'inherit', fontSize: 14, lineHeight: 1.6 }}>
      {/* Command line */}
      <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 2 }}>
        <span style={{ color: '#c8541a', fontWeight: 600, marginRight: 10 }}>{state.cmdText.startsWith('>') ? '>' : ''}</span>
        <span style={{ color: '#e8e4df' }}>{state.cmdText.replace(/^> /, '')}</span>
        {!showFound && <span className="cursor-block" />}
      </div>

      {/* Flags */}
      {showFlags && FLAGS.slice(0, state.flagsShown).map((flag, i) => {
        const parts = flag.trim().split(' ')
        const name = parts[0]
        const val = parts.slice(1).join(' ')
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 2, paddingLeft: 22 }}>
            <span style={{ color: '#6e6b65' }}>{name}</span>
            <span style={{ color: '#bab6b0' }}>&nbsp;{val}</span>
          </div>
        )
      })}

      {showScanning && <div style={{ height: 10 }} />}

      {/* Scanning line */}
      {showScanning && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2, color: '#6e6b65', fontSize: 13 }}>
          <span className="spin-char" style={{ color: '#c8541a' }}>&#x27F3;</span>
          <span>Querying 400M domain index&hellip;</span>
        </div>
      )}

      {showFound && <div style={{ height: 10 }} />}

      {/* Found line */}
      {showFound && (
        <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 2 }}>
          <span style={{ color: '#7ab87a', fontWeight: 600 }}>&#x2713;&nbsp; Found 20 results &mdash; streaming:</span>
        </div>
      )}

      {showResults && <div style={{ height: 6 }} />}

      {/* Results */}
      {showResults && RESULTS.slice(0, state.resultsShown).map((r, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: 2, fontSize: 13 }}>
          <span style={{ color: '#2e2e35', flex: '0 0 28px', fontSize: 11 }}>{r.idx}</span>
          <span style={{ color: '#7ab87a', fontWeight: 600, flex: '0 0 190px' }}>{r.domain}</span>
          <span style={{ color: '#5a5a60', flex: '0 0 180px', fontSize: 12.5 }}>{r.cat}</span>
          <span style={{ color: '#2e2e35', fontSize: 11.5 }}>{r.rel}</span>
        </div>
      ))}

      {showResults && state.resultsShown >= RESULTS.length && (
        <div style={{ color: '#2e2e35', fontSize: 12, fontStyle: 'italic', paddingLeft: 28 }}>
          &hellip; 14 more &middot; run: dataterm fetch-pricing stripe.com
        </div>
      )}

      {showFound && <div style={{ height: 10 }} />}

      {/* Next prompt cursor */}
      {showFound && (
        <div style={{ display: 'flex', alignItems: 'flex-start' }}>
          <span style={{ color: '#c8541a', fontWeight: 600, marginRight: 10 }}>{'>'}</span>
          <span className="cursor-block" />
        </div>
      )}
    </div>
  )
}
