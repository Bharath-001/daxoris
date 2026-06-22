// ============================================================
// AuthorityRibbon — Static 6-element grid, zero CLS
// ============================================================

const ITEMS = [
  { type: 'client', name: 'Apex Global Logistics',       detail: 'Enterprise Client',        accent: '#6B7280' },
  { type: 'badge',  name: 'SOC 2 TYPE II COMPLIANT',     detail: 'Security & Availability',  accent: '#10B981' },
  { type: 'client', name: 'Sovereign Healthcare Systems', detail: 'Enterprise Client',        accent: '#6B7280' },
  { type: 'badge',  name: 'ISO 27001 REGISTERED',        detail: 'Information Security',     accent: '#10B981' },
  { type: 'client', name: 'Prime Wealth Management',     detail: 'Enterprise Client',        accent: '#6B7280' },
  { type: 'badge',  name: 'HIPAA CERTIFIED',             detail: 'Healthcare Compliance',    accent: '#10B981' },
] as const;

export default function AuthorityRibbon(): React.JSX.Element {
  return (
    <section
      aria-label="Client authority and compliance certifications"
      style={{
        background: '#111827',
        borderTop: '1px solid rgba(249,250,251,0.06)',
        borderBottom: '1px solid rgba(249,250,251,0.06)',
        padding: '32px 0',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <p style={{
          textAlign: 'center',
          fontSize: '0.6875rem',
          fontWeight: 600,
          color: '#4B5563',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginBottom: 20,
        }}>
          Trusted by enterprise organizations across regulated industries
        </p>

        {/* 6-column grid */}
        <div
          role="list"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 10,
          }}
        >
          {ITEMS.map(item => (
            <div
              key={item.name}
              role="listitem"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '16px 12px',
                borderRadius: 10,
                background: item.type === 'badge'
                  ? 'rgba(16,185,129,0.06)'
                  : 'rgba(249,250,251,0.03)',
                border: `1px solid ${item.type === 'badge' ? 'rgba(16,185,129,0.15)' : 'rgba(249,250,251,0.07)'}`,
                gap: 6,
              }}
            >
              {item.type === 'badge' && (
                <svg width="14" height="14" viewBox="0 0 20 20" fill="#10B981" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944z" clipRule="evenodd"/>
                </svg>
              )}
              <p style={{ margin: 0, fontSize: '0.7rem', fontWeight: 700, color: item.type === 'badge' ? '#D1FAE5' : '#D1D5DB', lineHeight: 1.3 }}>
                {item.name}
              </p>
              <p style={{ margin: 0, fontSize: '0.625rem', color: item.accent }}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
