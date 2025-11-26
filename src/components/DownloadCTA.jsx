const DownloadCTA = () => {
  return (
    <section className="relative"
             style={{
               padding: 'var(--space-3xl) 0',
               background: 'var(--theme-surface-surface)'
             }}>
      <div className="container">
        <div className="relative overflow-hidden flex items-center"
             style={{
               borderRadius: 'var(--shape-corner-lg)',
               background: 'var(--palette-grey-1200)',
               minHeight: '80vh',
               padding: 'var(--space-6xl) var(--space-4xl)',
               boxShadow: '0 20px 25px rgba(0, 0, 0, 0.15)'
             }}>
          <div className="relative z-10"
               style={{ maxWidth: '960px' }}>
            <h2 className="heading-2"
                style={{
                  color: 'var(--palette-grey-0)',
                  marginBottom: 'var(--space-3xl)',
                  lineHeight: 1.2
                }}>
              Download EntropyField<br />
              Mighty for<br />
              MacOS
            </h2>

            <div className="flex flex-col sm:flex-row items-start"
                 style={{ gap: 'var(--space-sm)' }}>
              <button className="btn-primary"
                      style={{
                        background: 'var(--palette-grey-0)',
                        color: 'var(--palette-grey-1200)'
                      }}
                      onMouseEnter={(e) => e.target.style.background = 'var(--palette-grey-50)'}
                      onMouseLeave={(e) => e.target.style.background = 'var(--palette-grey-0)'}>
                Download for Apple Silicon
              </button>
              <button className="btn-secondary"
                      style={{
                        background: 'var(--palette-grey-800)',
                        color: 'var(--palette-grey-0)',
                        borderColor: 'var(--palette-grey-600)'
                      }}
                      onMouseEnter={(e) => e.target.style.background = 'var(--palette-grey-700)'}
                      onMouseLeave={(e) => e.target.style.background = 'var(--palette-grey-800)'}>
                Download for Intel
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadCTA;
