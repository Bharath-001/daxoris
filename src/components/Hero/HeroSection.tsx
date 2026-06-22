// ============================================================
// HeroSection — Server Component (complete UI rebuild)
// ============================================================

import Button from '@mui/material/Button';
import SVGLoader from '@/components/Hero/SVGLoader';

export default function HeroSection(): React.JSX.Element {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 100,
        paddingBottom: 80,
        overflow: 'hidden',
        background: '#0B0F19',
      }}
    >
      {/* Background effects */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', top: '5%', left: '20%',
          width: 500, height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }} />
        <div style={{
          position: 'absolute', bottom: '15%', right: '10%',
          width: 400, height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }} />
        {/* Grid */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)`,
          backgroundSize: '52px 52px',
        }} />
      </div>

      <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto', padding: '0 24px', width: '100%' }}>
        {/* Two-column grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
          gap: '60px',
          alignItems: 'center',
        }}>

          {/* LEFT — Copy */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>

            {/* Badge */}
            <div style={{ display: 'flex' }}>
              <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '6px 14px', borderRadius: 999,
              background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)',
              marginBottom: 32,
            }}>
              <span style={{ display: 'block', width: 6, height: 6, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 10px #10B981' }} />
              <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: '#10B981', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Introducing Daxoris Software
              </span>
            </div>
            </div>

            {/* H1 */}
            <h1 id="hero-heading" style={{ margin: '0 0 24px', fontWeight: 800, fontSize: 'clamp(2.5rem, 5vw, 4.25rem)', lineHeight: 1.1, color: '#F9FAFB', letterSpacing: '-0.02em' }}>
              Engineering Built on <br />
              <span style={{ color: '#10B981', background: 'linear-gradient(to right, #34D399, #10B981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Flawless Logic & Scale.
              </span>
            </h1>

            {/* H2/Description */}
            <p style={{ margin: '0 0 40px', fontSize: '1.0625rem', color: '#9CA3AF', lineHeight: 1.7, maxWidth: 640 }}>
              Daxoris represents the architectural intersection of Data Dexterity (Dax) and Divine Light (Or). We engineer high-performance software ecosystems, clean database architectures, and intelligent AI frameworks. Fully rooted in the timeless principles of flawless design, logical truth, and unshakeable operational integrity, we transform complex corporate challenges into scalable, lightning-fast digital solutions built on the absolute logic of the Ultimate Creator.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <a href="#lead-capture" style={{ display: 'inline-block', textDecoration: 'none' }}>
                  <Button
                    variant="contained"
                    size="large"
                    id="hero-primary-cta"
                    aria-label="Schedule your free live system architecture review"
                    sx={{
                      background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                      color: '#0B0F19',
                      fontWeight: 700,
                      fontSize: '0.9375rem',
                      px: 4,
                      py: 1.75,
                      borderRadius: '10px',
                      textTransform: 'none',
                      boxShadow: '0 4px 24px rgba(16,185,129,0.25)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #34D399 0%, #10B981 100%)',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 8px 32px rgba(16,185,129,0.4)',
                      },
                      transition: 'all 0.2s ease',
                    }}
                  >
                    Schedule Your Live System Architecture Review
                  </Button>
                </a>
                <p style={{ margin: '10px 0 0', fontSize: '0.75rem', color: '#6B7280', lineHeight: 1.6 }}>
                  Assessment is completely free. Zero sales pitch. Receive your custom diagnostic report in 15 minutes.
                </p>
              </div>

              <a href="#case-study" id="hero-secondary-cta" style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                fontSize: '0.875rem', fontWeight: 500,
                color: '#9CA3AF', textDecoration: 'none',
                width: 'fit-content',
                transition: 'color 0.15s',
              }}>
                Explore Our Client Success Portfolio
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </a>
            </div>

            {/* Micro stats */}
            <div style={{
              display: 'flex', flexWrap: 'wrap', gap: '24px 40px',
              paddingTop: 24,
              borderTop: '1px solid rgba(249,250,251,0.07)',
            }}>
              {[
                { value: '99.99%', label: 'Uptime SLA' },
                { value: '−30%', label: 'Cloud Cost Reduction' },
                { value: '< 6 wks', label: 'Time-to-Production' },
              ].map(s => (
                <div key={s.label}>
                  <div style={{ fontSize: '1.375rem', fontWeight: 800, color: '#10B981' }}>{s.value}</div>
                  <div style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — SVG Diagram */}
          <div style={{
            background: 'rgba(17,24,39,0.7)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(249,250,251,0.08)',
            borderRadius: 16,
            padding: '28px 24px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <div>
                <p style={{ margin: 0, fontSize: '0.8125rem', fontWeight: 600, color: '#F9FAFB' }}>Multi-Cloud Architecture Overview</p>
                <p style={{ margin: '4px 0 0', fontSize: '0.7rem', color: '#6B7280' }}>Hover nodes to explore connections</p>
              </div>
              <div style={{ display: 'flex', gap: 6 }} aria-hidden="true">
                {['#EF4444','#F59E0B','#10B981'].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
              </div>
            </div>
            <SVGLoader />
          </div>

        </div>
      </div>
    </section>
  );
}
