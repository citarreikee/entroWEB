const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20"
             style={{ background: 'var(--theme-surface-surface)' }}>
      <div className="container relative z-10 py-20">
        <div className="grid-row" style={{ alignItems: 'center' }}>
          {/* Mobile: Image First */}
          <div className="grid-col col-xs-4 col-md-6 md:hidden"
               style={{ marginBottom: 'var(--space-4xl)' }}>
            <img
              src="/mock.png"
              alt="EntropyField Mighty Dashboard"
              style={{
                width: '100%',
                height: 'auto'
              }}
            />
          </div>

          {/* Left Column - Content */}
          <div className="grid-col col-xs-4 col-md-6">
            {/* Logo */}
            <div className="flex items-center mb-16" style={{ gap: 'var(--space-sm)' }}>
              <img src="/mighty.png" alt="EntropyField Mighty" className="w-6 h-6" />
              <span className="body" style={{ color: 'var(--theme-surface-on-surface)' }}>EntropyField Mighty</span>
            </div>

            {/* Main Heading */}
            <h1 className="landing-main"
                style={{
                  color: 'var(--theme-surface-on-surface)',
                  marginBottom: 'var(--space-sm)',
                  textAlign: 'left'
                }}>
              Enjoy Interaction
            </h1>

            {/* Subtitle */}
            <p className="heading-3 second-line"
               style={{
                 marginBottom: 'var(--space-6xl)',
                 textAlign: 'left'
               }}>
              with spatial Agentic AI
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start"
                 style={{ gap: 'var(--space-sm)' }}>
              <button className="btn-primary">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <span>Download for MacOS</span>
              </button>
              <button className="btn-secondary">
                Explore use cases
              </button>
            </div>
          </div>

          {/* Right Column - Product Image */}
          <div className="grid-col col-xs-4 col-md-6 hidden md:block">
            <div className="flex items-center justify-center">
              <img
                src="/mock.png"
                alt="EntropyField Mighty Dashboard"
                style={{
                  width: '100%',
                  height: 'auto'
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
