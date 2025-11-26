import { useScrollAnimation } from '../hooks/useScrollAnimation';

const PricingSection = () => {
  const [devCardRef, devCardVisible] = useScrollAnimation({ threshold: 0.2 });
  const [userCardRef, userCardVisible] = useScrollAnimation({ threshold: 0.2 });
  const [orgCardRef, orgCardVisible] = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="relative overflow-hidden"
             style={{
               padding: '55px 0',
               background: 'var(--theme-surface-surface)',
               borderTop: '1px solid var(--theme-outline-variant)'
             }}>
      {/* Dotted Background Pattern */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: 'radial-gradient(circle, #999 1px, transparent 1px)',
        backgroundSize: '24px 24px'
      }}></div>

      <div className="container relative z-10">
        <div className="grid-row">
          {/* For Developers */}
          <div
            ref={devCardRef}
            className={`grid-col col-xs-4 col-sm-4 col-md-4 relative flex items-center justify-center scroll-slide-up ${devCardVisible ? 'visible' : ''}`}
          >
            {/* Diamond Border SVG */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" style={{ transform: 'scale(1.1)' }}>
              <path
                d="M 200 50 L 350 200 L 200 350 L 50 200 Z"
                fill="none"
                stroke="url(#gradient1)"
                strokeWidth="2"
                strokeDasharray="4 4"
                opacity="0.4"
              >
                <animate attributeName="stroke-dashoffset" from="0" to="16" dur="1s" repeatCount="indefinite" />
              </path>
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4285f4" />
                  <stop offset="50%" stopColor="#9c27b0" />
                  <stop offset="100%" stopColor="#4285f4" />
                </linearGradient>
              </defs>
            </svg>

            {/* Card Content */}
            <div className="relative text-center"
                 style={{
                   background: 'var(--theme-surface-surface)',
                   borderRadius: 'var(--shape-corner-xl)',
                   padding: 'var(--space-4xl) var(--space-3xl)',
                   maxWidth: '480px'
                 }}>
              <p className="small"
                 style={{
                   color: 'var(--theme-surface-on-surface-variant)',
                   fontWeight: 500,
                   marginBottom: 'var(--space-sm)'
                 }}>
                Available at no charge
              </p>
              <h3 className="heading-4"
                  style={{
                    color: 'var(--theme-surface-on-surface)',
                    marginBottom: 'var(--space-xs)'
                  }}>
                For developers
              </h3>
              <p className="body"
                 style={{
                   color: 'var(--theme-surface-on-surface-variant)',
                   marginBottom: 'var(--space-4xl)',
                   fontSize: 'clamp(0.875rem, 1.2vw, 1.125rem)'
                 }}>
                Achieve new heights
              </p>
              <button className="btn-primary">
                Download
              </button>
            </div>
          </div>

          {/* For Users */}
          <div
            ref={userCardRef}
            className={`grid-col col-xs-4 col-sm-4 col-md-4 relative flex items-center justify-center scroll-slide-up stagger-2 ${userCardVisible ? 'visible' : ''}`}
          >
            {/* Diamond Border SVG */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" style={{ transform: 'scale(1.1)' }}>
              <path
                d="M 200 50 L 350 200 L 200 350 L 50 200 Z"
                fill="none"
                stroke="url(#gradient2)"
                strokeWidth="2"
                strokeDasharray="4 4"
                opacity="0.4"
              >
                <animate attributeName="stroke-dashoffset" from="0" to="16" dur="1s" repeatCount="indefinite" />
              </path>
              <defs>
                <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ea4335" />
                  <stop offset="50%" stopColor="#fbbc04" />
                  <stop offset="100%" stopColor="#ea4335" />
                </linearGradient>
              </defs>
            </svg>

            {/* Card Content */}
            <div className="relative text-center"
                 style={{
                   background: 'var(--theme-surface-surface)',
                   borderRadius: 'var(--shape-corner-xl)',
                   padding: 'var(--space-4xl) var(--space-3xl)',
                   maxWidth: '480px'
                 }}>
              <p className="small"
                 style={{
                   color: 'var(--theme-surface-on-surface-variant)',
                   fontWeight: 500,
                   marginBottom: 'var(--space-sm)'
                 }}>
                Pioneer Program Available
              </p>
              <h3 className="heading-4"
                  style={{
                    color: 'var(--theme-surface-on-surface)',
                    marginBottom: 'var(--space-xs)'
                  }}>
                For Home Users
              </h3>
              <p className="body"
                 style={{
                   color: 'var(--theme-surface-on-surface-variant)',
                   marginBottom: 'var(--space-4xl)',
                   fontSize: 'clamp(0.875rem, 1.2vw, 1.125rem)'
                 }}>
                Activate your digital butler
              </p>
              <button className="btn-primary">
                Join waitlist
              </button>
            </div>
          </div>

          {/* For Organizations */}
          <div
            ref={orgCardRef}
            className={`grid-col col-xs-4 col-sm-4 col-md-4 relative flex items-center justify-center scroll-slide-up stagger-3 ${orgCardVisible ? 'visible' : ''}`}
          >
            {/* Diamond Border SVG */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" style={{ transform: 'scale(1.1)' }}>
              <path
                d="M 200 50 L 350 200 L 200 350 L 50 200 Z"
                fill="none"
                stroke="url(#gradient3)"
                strokeWidth="2"
                strokeDasharray="4 4"
                opacity="0.4"
              >
                <animate attributeName="stroke-dashoffset" from="0" to="16" dur="1s" repeatCount="indefinite" />
              </path>
              <defs>
                <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9c27b0" />
                  <stop offset="50%" stopColor="#4285f4" />
                  <stop offset="100%" stopColor="#9c27b0" />
                </linearGradient>
              </defs>
            </svg>

            {/* Card Content */}
            <div className="relative text-center"
                 style={{
                   background: 'var(--theme-surface-surface)',
                   borderRadius: 'var(--shape-corner-xl)',
                   padding: 'var(--space-4xl) var(--space-3xl)',
                   maxWidth: '480px'
                 }}>
              <p className="small"
                 style={{
                   color: 'var(--theme-surface-on-surface-variant)',
                   fontWeight: 500,
                   marginBottom: 'var(--space-sm)'
                 }}>
                Coming soon
              </p>
              <h3 className="heading-4"
                  style={{
                    color: 'var(--theme-surface-on-surface)',
                    marginBottom: 'var(--space-xs)'
                  }}>
                For Organizations
              </h3>
              <p className="body"
                 style={{
                   color: 'var(--theme-surface-on-surface-variant)',
                   marginBottom: 'var(--space-4xl)',
                   fontSize: 'clamp(0.875rem, 1.2vw, 1.125rem)'
                 }}>
                Level up your entire space
              </p>
              <button className="btn-secondary">
                Notify me
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
