// ============================================================
// RoadmapTimeline — 3-step lifecycle timeline
// ============================================================

const STEPS = [
  {
    num: '01',
    title: 'Diagnostic Assessment',
    description: 'Our senior architects conduct comprehensive system deep-dives — analyzing performance bottlenecks, security surface vulnerabilities, and cloud cost inefficiencies to establish a quantitative baseline.',
    deliverable: 'System Health Scorecard & Technical Audit Report',
  },
  {
    num: '02',
    title: 'Architecture Blueprinting',
    description: 'Custom configurations are engineered based on diagnostic findings. Our team designs modular infrastructure blueprints aligned to your compliance requirements, scalability targets, and operational team capabilities.',
    deliverable: 'Modular Implementation Strategy & Cloud Cost Optimization Model',
  },
  {
    num: '03',
    title: 'Managed Integration',
    description: 'Full phased migration paths are executed by Daxoris Software — handling all coding, staging, and deployment. Your team retains high-level review authority while we manage the complete operational transition.',
    deliverable: 'Fully Managed Infrastructure with 24/7 Monitoring',
  },
];

export default function RoadmapTimeline(): React.JSX.Element {
  return (
    <section id="roadmap" style={{ background: '#0B0F19', padding: '96px 0', position: 'relative' }}>
      <div style={{ height: 1, position: 'absolute', top: 0, left: 0, right: 0, background: 'linear-gradient(to right, transparent, rgba(16,185,129,0.2) 50%, transparent)' }} aria-hidden="true" />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{ margin: '0 0 12px', fontSize: '0.6875rem', fontWeight: 700, color: '#10B981', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Engagement Lifecycle
          </p>
          <h2 style={{ margin: '0 0 16px', fontWeight: 800, fontSize: 'clamp(1.75rem, 3.5vw, 2.625rem)', color: '#F9FAFB' }}>
            Technical Modernization <span className="text-gradient-accent">Roadmap</span>
          </h2>
          <p style={{ margin: 0, color: '#9CA3AF', maxWidth: 520, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.7 }}>
            A structured, risk-minimized 3-phase engagement model delivering measurable outcomes at every milestone.
          </p>
        </div>

        {/* Steps grid */}
        <ol
          aria-label="Technical modernization roadmap steps"
          style={{
            margin: 0, padding: 0,
            listStyle: 'none',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 20,
            alignItems: 'stretch',
          }}
        >
          {STEPS.map((step, i) => (
            <li key={step.num} style={{
              display: 'flex',
              flexDirection: 'column',
              background: '#111827',
              border: '1px solid rgba(249,250,251,0.07)',
              borderRadius: 14,
              padding: '32px 28px',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* Step number — large background */}
              <div aria-hidden="true" style={{
                position: 'absolute', top: -8, right: 16,
                fontSize: '6rem', fontWeight: 900, color: 'rgba(16,185,129,0.04)',
                lineHeight: 1, userSelect: 'none',
              }}>
                {step.num}
              </div>

              {/* Badge */}
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'linear-gradient(135deg, #10B981, #059669)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 900, fontSize: '0.875rem', color: '#0B0F19',
                marginBottom: 20, flexShrink: 0,
                boxShadow: '0 0 0 4px rgba(16,185,129,0.12)',
              }} aria-label={`Step ${step.num}`}>
                {step.num}
              </div>

              {/* Title */}
              <h3 style={{ margin: '0 0 12px', fontWeight: 700, fontSize: '1.0625rem', color: '#F9FAFB', lineHeight: 1.3 }}>
                {step.title}
              </h3>

              {/* Description */}
              <p style={{ margin: '0 0 20px', fontSize: '0.875rem', color: '#9CA3AF', lineHeight: 1.7, flex: 1 }}>
                {step.description}
              </p>

              {/* Deliverable */}
              <div style={{
                display: 'flex', gap: 12, alignItems: 'flex-start',
                padding: '14px 16px',
                background: 'rgba(16,185,129,0.06)',
                border: '1px solid rgba(16,185,129,0.15)',
                borderRadius: 10,
              }}>
                <svg style={{ flexShrink: 0, marginTop: 1 }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
                <div>
                  <p style={{ margin: '0 0 3px', fontSize: '0.6rem', fontWeight: 800, color: '#10B981', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Deliverable</p>
                  <p style={{ margin: 0, fontSize: '0.8125rem', color: '#D1D5DB', fontWeight: 500, lineHeight: 1.5 }}>{step.deliverable}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
