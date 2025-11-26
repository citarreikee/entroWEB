const Footer = () => {
  return (
    <footer className="relative"
            style={{
              background: 'var(--theme-surface-surface)',
              padding: 'var(--space-6xl) 0 var(--space-2xl)'
            }}>
      <div className="container">
        {/* Top Section - 3 Columns */}
        <div className="grid-row" style={{ marginBottom: 'var(--space-6xl)' }}>
          {/* Tagline */}
          <div className="grid-col col-xs-4 col-md-4">
            <h3 className="heading-5" style={{
              color: 'var(--theme-surface-on-surface)',
              fontWeight: 500
            }}>
              Enjoy Interaction
            </h3>
          </div>

          {/* Product Links */}
          <div className="grid-col col-xs-4 col-md-4">
            <h4 className="caption"
                style={{
                  color: 'var(--theme-surface-on-surface)',
                  fontWeight: 600,
                  marginBottom: 'var(--space-lg)'
                }}>
              Product
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              <li style={{ marginBottom: 'var(--space-md)' }}>
                <a href="#download" className="caption transition"
                   style={{ color: 'var(--theme-text-link-states-enabled)' }}>
                  Download
                </a>
              </li>
              <li style={{ marginBottom: 'var(--space-md)' }}>
                <a href="#product" className="caption transition"
                   style={{ color: 'var(--theme-text-link-states-enabled)' }}>
                  Product
                </a>
              </li>
              <li style={{ marginBottom: 'var(--space-md)' }}>
                <a href="#" className="caption transition"
                   style={{ color: 'var(--theme-text-link-states-enabled)' }}>
                  Docs
                </a>
              </li>
              <li style={{ marginBottom: 'var(--space-md)' }}>
                <a href="#" className="caption transition"
                   style={{ color: 'var(--theme-text-link-states-enabled)' }}>
                  Changelog
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div className="grid-col col-xs-4 col-md-4">
            <h4 className="caption"
                style={{
                  color: 'var(--theme-surface-on-surface)',
                  fontWeight: 600,
                  marginBottom: 'var(--space-lg)'
                }}>
              Resources
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              <li style={{ marginBottom: 'var(--space-md)' }}>
                <a href="#blog" className="caption transition"
                   style={{ color: 'var(--theme-text-link-states-enabled)' }}>
                  Blog
                </a>
              </li>
              <li style={{ marginBottom: 'var(--space-md)' }}>
                <a href="#pricing" className="caption transition"
                   style={{ color: 'var(--theme-text-link-states-enabled)' }}>
                  Pricing
                </a>
              </li>
              <li style={{ marginBottom: 'var(--space-md)' }}>
                <a href="#use-cases" className="caption transition"
                   style={{ color: 'var(--theme-text-link-states-enabled)' }}>
                  Use Cases
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Large Mighty Text */}
        <div style={{ marginBottom: 'var(--space-5xl)' }}>
          <h2 className="heading-00"
              style={{
                color: 'var(--theme-surface-on-surface)',
                lineHeight: 0.9,
                fontSize: 'clamp(2rem, 4.5vw, 100vw)',
                fontWeight: 600
              }}>
            Connect · Compute · Coordinate
          </h2>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between"
             style={{
               gap: 'var(--space-lg)',
               paddingTop: 'var(--space-xl)',
               borderTop: '1px solid var(--theme-outline-variant)'
             }}>
          <div className="flex items-center" style={{ gap: 'var(--space-sm)' }}>
            <img src="/mighty.png" alt="EntropyField" className="w-5 h-5" />
            <span className="small" style={{ color: 'var(--theme-surface-on-surface-variant)' }}>
              © 2025 EntropyField
            </span>
          </div>

          <div className="flex items-center"
               style={{
                 gap: 'var(--space-xl)',
                 flexWrap: 'wrap'
               }}>
            <a href="#" className="small transition"
               style={{ color: 'var(--theme-text-link-states-enabled)' }}>
              About EntropyField
            </a>
            <a href="#" className="small transition"
               style={{ color: 'var(--theme-text-link-states-enabled)' }}>
              Products
            </a>
            <a href="#" className="small transition"
               style={{ color: 'var(--theme-text-link-states-enabled)' }}>
              Privacy
            </a>
            <a href="#" className="small transition"
               style={{ color: 'var(--theme-text-link-states-enabled)' }}>
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
