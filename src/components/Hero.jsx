const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden"
             style={{
               background: 'var(--theme-surface-surface)',
               paddingTop: 'calc(var(--nav-height) + var(--space-2xl))'
             }}>
      <div className="container relative z-10" style={{
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-3xl)'
      }}>
        <div className="grid-row" style={{ alignItems: 'center' }}>
          {/* Mobile: Image First */}
          <div className="grid-col col-xs-4 col-md-6 md:hidden"
               style={{ marginBottom: 'var(--space-3xl)' }}>
            <img
              src="/mock.png"
              alt="EntropyField Mighty AI Dashboard"
              style={{
                width: '100%',
                height: 'auto'
              }}
            />
          </div>

          {/* Left Column - Content */}
          <div className="grid-col col-xs-4 col-md-6">
            {/* Logo */}
            <div className="flex items-center" style={{
              gap: 'var(--space-sm)',
              marginBottom: 'var(--space-3xl)'
            }}>
              <img src="/mighty.png" alt="EntropyField Mighty AI" className="w-6 h-6" />
              <span className="body" style={{ color: 'var(--theme-surface-on-surface)' }}>EntropyField Mighty AI</span>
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
                 marginBottom: 'var(--space-4xl)',
                 textAlign: 'left'
               }}>
              with spatial Agentic AI
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start"
                 style={{ gap: 'var(--space-md)' }}>
              <a href="#pricing">
                <button className="btn-primary">
                  <span>Get Started</span>
                </button>
              </a>
              <a href="#use-cases">
                <button className="btn-secondary">
                  Explore use cases
                </button>
              </a>
            </div>
          </div>

          {/* Right Column - Product Image */}
          <div className="grid-col col-xs-4 col-md-6 hidden md:block">
            <div className="flex items-center justify-center">
              <img
                src="/mock.png"
                alt="EntropyField Mighty AI Dashboard"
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
