// ============================================================
// CaseStudySection — Metrics + narrative + testimonial
// ============================================================

export default function CaseStudySection(): React.JSX.Element {
  return (
    <section id="case-study" style={{ background: '#111827', padding: '96px 0', position: 'relative' }}>
      <div style={{ height: 1, position: 'absolute', top: 0, left: 0, right: 0, background: 'linear-gradient(to right, transparent, rgba(16,185,129,0.2) 50%, transparent)' }} aria-hidden="true" />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <div style={{ marginBottom: 56 }}>
          <p style={{ margin: '0 0 8px', fontSize: '0.6875rem', fontWeight: 700, color: '#10B981', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Client Case Study
          </p>
          <h2 style={{ margin: 0, fontWeight: 800, fontSize: 'clamp(1.75rem, 3.5vw, 2.625rem)', color: '#F9FAFB' }}>
            Apex Global Logistics
          </h2>
        </div>

        {/* Two-column layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
          gap: 48,
          alignItems: 'start',
        }}>

          {/* LEFT — Metrics + Testimonial */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Metrics */}
            {[
              { value: '−43%', label: 'REDUCTION IN SYSTEM LATENCY', color: '#10B981', glow: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.2)' },
              { value: '$580k', label: 'ANNUAL CLOUD SPEND SAVED', color: '#3B82F6', glow: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.2)' },
            ].map(m => (
              <div key={m.label} style={{
                padding: '32px 28px',
                borderRadius: 14,
                background: m.glow,
                border: `1px solid ${m.border}`,
                position: 'relative',
                overflow: 'hidden',
              }}>
                <div className="metric-number" style={{ color: m.color }}>{m.value}</div>
                <p style={{ margin: '8px 0 0', fontSize: '0.6875rem', fontWeight: 700, color: '#9CA3AF', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {m.label}
                </p>
              </div>
            ))}

            {/* Testimonial */}
            <blockquote style={{
              margin: 0,
              padding: '28px 28px 28px 24px',
              borderRadius: 14,
              background: 'rgba(17,24,39,0.8)',
              border: '1px solid rgba(249,250,251,0.08)',
              borderLeft: '4px solid #10B981',
              position: 'relative',
            }}>
              <span aria-hidden="true" style={{ position: 'absolute', top: 12, right: 20, fontSize: '4rem', color: '#10B981', opacity: 0.15, lineHeight: 1, fontFamily: 'Georgia, serif' }}>"</span>
              <p style={{ margin: '0 0 20px', color: '#D1D5DB', lineHeight: 1.7, fontStyle: 'italic', fontSize: '0.9375rem' }}>
                "Partnering with Daxoris Software allowed us to migrate our legacy infrastructure with zero operational downtime, transforming our logistics platform into a major competitive advantage."
              </p>
              <footer style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                  background: 'linear-gradient(135deg, #10B981, #059669)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700, color: '#0B0F19',
                }}>MV</div>
                <div>
                  <cite style={{ fontStyle: 'normal', fontWeight: 600, color: '#F9FAFB', fontSize: '0.875rem' }}>Marcus Vance</cite>
                  <p style={{ margin: '2px 0 0', fontSize: '0.75rem', color: '#9CA3AF' }}>CTO, <span style={{ color: '#10B981' }}>Apex Global Logistics</span></p>
                </div>
              </footer>
            </blockquote>
          </div>

          {/* RIGHT — Challenge / Solution / Outcome */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              {
                label: 'The Challenge', icon: '⚠',
                color: '#EF4444', bg: 'rgba(239,68,68,0.07)', border: 'rgba(239,68,68,0.18)',
                text: 'Peak traffic legacy latency crashes were crippling operations. The monolithic infrastructure could not dynamically scale during demand surges, resulting in cascading failures during critical shipping windows and significant revenue loss.',
              },
              {
                label: 'The Solution', icon: '⚙',
                color: '#10B981', bg: 'rgba(16,185,129,0.07)', border: 'rgba(16,185,129,0.18)',
                text: 'Daxoris Software deployed auto-scaling container architectures across a multi-cloud Kubernetes environment, replacing the legacy monolith with microservices orchestrated via Helm and GitOps IaC pipelines. A zero-trust perimeter was simultaneously implemented.',
              },
              {
                label: 'The Outcome', icon: '✓',
                color: '#3B82F6', bg: 'rgba(59,130,246,0.07)', border: 'rgba(59,130,246,0.18)',
                text: 'Within 6 weeks of managed migration, Apex achieved 43% latency reduction and eliminated all peak-traffic outages. Cloud operational spend was reduced by $580,000 annually through right-sizing and reserved capacity optimization.',
              },
            ].map(block => (
              <div key={block.label} style={{
                padding: '24px',
                borderRadius: 12,
                background: block.bg,
                border: `1px solid ${block.border}`,
                borderLeft: `3px solid ${block.color}`,
              }}>
                <p style={{ margin: '0 0 10px', fontSize: '0.6875rem', fontWeight: 700, color: block.color, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {block.icon} {block.label}
                </p>
                <p style={{ margin: 0, fontSize: '0.875rem', color: '#9CA3AF', lineHeight: 1.7 }}>
                  {block.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
