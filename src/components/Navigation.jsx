import { useState, useEffect } from 'react';

const Navigation = () => {
  const [useCasesOpen, setUseCasesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down
        setIsVisible(false);
      } else {
        // Scrolling up
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur transition-transform"
         style={{
           background: 'var(--theme-surface-overlay)',
           height: 'var(--nav-height)',
           transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
           transitionDuration: '300ms'
         }}>
      <div className="container flex items-center justify-between h-full">
        <div className="flex items-center" style={{ gap: 'var(--space-4xl)' }}>
          {/* Logo */}
          <a href="#home" className="flex items-center transition" style={{ gap: 'var(--space-sm)' }}>
            <img src="/mighty.png" alt="EntropyField Mighty AI" className="w-6 h-6" />
            <span className="call-to-action--nav hidden sm:block" style={{ color: 'var(--theme-surface-on-surface)' }}>
              EntropyField Mighty AI
            </span>
            <span className="call-to-action--nav sm:hidden" style={{ color: 'var(--theme-surface-on-surface)' }}>
              Mighty AI
            </span>
          </a>

          {/* Nav Links */}
          <div className="hidden md:flex items-center" style={{ gap: 'var(--space-lg)' }}>
            <a href="#product" className="call-to-action--nav transition"
               style={{ color: 'var(--theme-text-link-states-enabled)' }}>
              Product
            </a>

            {/* Use Cases Dropdown */}
            <div className="relative"
              onMouseEnter={() => setUseCasesOpen(true)}
              onMouseLeave={() => setUseCasesOpen(false)}
            >
              <button className="call-to-action--nav flex items-center transition"
                      style={{
                        gap: 'var(--space-xs)',
                        color: 'var(--theme-text-link-states-enabled)'
                      }}>
                Use Cases
                <svg className="w-3.5 h-3.5 transition-transform" style={{
                  transform: useCasesOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {useCasesOpen && (
                <div className="absolute"
                     style={{
                       top: '100%',
                       left: '50%',
                       transform: 'translateX(-50%)',
                       paddingTop: 'var(--space-md)',
                       paddingBottom: 'var(--space-lg)',
                       pointerEvents: 'auto',
                       minWidth: '600px',
                       maxWidth: '90vw',
                       zIndex: 1000
                     }}
                     onMouseEnter={() => setUseCasesOpen(true)}
                     onMouseLeave={() => setUseCasesOpen(false)}>
                    <div style={{
                      background: 'var(--theme-surface-surface)',
                      borderRadius: 'var(--shape-corner-lg)',
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.12)',
                      border: '1px solid var(--theme-outline-variant)',
                      padding: 'var(--space-lg) var(--space-xl)',
                      animation: 'dropdown-appear 300ms ease-out forwards',
                      transformOrigin: 'top center'
                    }}>
                      <style>{`
                        @keyframes dropdown-appear {
                          from {
                            opacity: 0;
                            transform: translateY(-8px) scale(0.96);
                          }
                          to {
                            opacity: 1;
                            transform: translateY(0) scale(1);
                          }
                        }
                        @keyframes item-appear {
                          from {
                            opacity: 0;
                            transform: translateX(-8px);
                          }
                          to {
                            opacity: 1;
                            transform: translateX(0);
                          }
                        }
                        .dropdown-item {
                          animation: item-appear 400ms ease-out forwards;
                          opacity: 0;
                        }
                        .dropdown-item:nth-child(1) { animation-delay: 50ms; }
                        .dropdown-item:nth-child(2) { animation-delay: 100ms; }
                        .dropdown-item:nth-child(3) { animation-delay: 150ms; }
                      `}</style>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 'var(--space-4xl)', alignItems: 'start' }}>
                        {/* Left: Description */}
                        <div style={{ paddingTop: 'var(--space-sm)' }}>
                          <h3 className="body" style={{
                            color: 'var(--theme-surface-on-surface)',
                            fontWeight: 'normal',
                            lineHeight: 1.5,
                            maxWidth: '280px'
                          }}>
                            Empowering makers, homes, and businesses alike
                          </h3>
                        </div>

                        {/* Right: Links */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0', maxWidth: '300px' }}>
                          <a href="#use-cases" className="dropdown-item flex items-center transition call-to-action--nav"
                             style={{
                               padding: 'var(--space-sm) var(--space-xs)',
                               borderRadius: 'var(--shape-corner-sm)',
                               color: 'var(--theme-surface-on-surface)',
                               gap: 'var(--space-xs)'
                             }}
                             onMouseEnter={(e) => {
                               e.currentTarget.style.background = 'var(--theme-surface-surface-container)';
                               e.currentTarget.querySelector('svg').style.transform = 'translateX(4px)';
                             }}
                             onMouseLeave={(e) => {
                               e.currentTarget.style.background = 'transparent';
                               e.currentTarget.querySelector('svg').style.transform = 'translateX(0)';
                             }}>
                            <span>Smart Device Maker</span>
                            <svg style={{
                              width: '16px',
                              height: '16px',
                              transition: 'transform 200ms ease-out'
                            }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </a>

                          <a href="#use-cases" className="dropdown-item flex items-center transition call-to-action--nav"
                             style={{
                               padding: 'var(--space-sm) var(--space-xs)',
                               borderRadius: 'var(--shape-corner-sm)',
                               color: 'var(--theme-surface-on-surface)',
                               gap: 'var(--space-xs)'
                             }}
                             onMouseEnter={(e) => {
                               e.currentTarget.style.background = 'var(--theme-surface-surface-container)';
                               e.currentTarget.querySelector('svg').style.transform = 'translateX(4px)';
                             }}
                             onMouseLeave={(e) => {
                               e.currentTarget.style.background = 'transparent';
                               e.currentTarget.querySelector('svg').style.transform = 'translateX(0)';
                             }}>
                            <span>Home User</span>
                            <svg style={{
                              width: '16px',
                              height: '16px',
                              transition: 'transform 200ms ease-out'
                            }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </a>

                          <a href="#use-cases" className="dropdown-item flex items-center transition call-to-action--nav"
                             style={{
                               padding: 'var(--space-sm) var(--space-xs)',
                               borderRadius: 'var(--shape-corner-sm)',
                               color: 'var(--theme-surface-on-surface)',
                               gap: 'var(--space-xs)'
                             }}
                             onMouseEnter={(e) => {
                               e.currentTarget.style.background = 'var(--theme-surface-surface-container)';
                               e.currentTarget.querySelector('svg').style.transform = 'translateX(4px)';
                             }}
                             onMouseLeave={(e) => {
                               e.currentTarget.style.background = 'transparent';
                               e.currentTarget.querySelector('svg').style.transform = 'translateX(0)';
                             }}>
                            <span>Property & Business</span>
                            <svg style={{
                              width: '16px',
                              height: '16px',
                              transition: 'transform 200ms ease-out'
                            }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                </div>
              )}
            </div>

            <a href="#pricing" className="call-to-action--nav transition"
               style={{ color: 'var(--theme-text-link-states-enabled)' }}>
              Pricing
            </a>

            <a href="#blog" className="call-to-action--nav transition"
               style={{ color: 'var(--theme-text-link-states-enabled)' }}>
              Blog
            </a>

            {/* Resources Dropdown */}
            <div className="relative"
              onMouseEnter={() => setResourcesOpen(true)}
              onMouseLeave={() => setResourcesOpen(false)}
            >
              <button className="call-to-action--nav flex items-center transition"
                      style={{
                        gap: 'var(--space-xs)',
                        color: 'var(--theme-text-link-states-enabled)'
                      }}>
                Resources
                <svg className="w-3.5 h-3.5 transition-transform" style={{
                  transform: resourcesOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {resourcesOpen && (
                <div className="absolute"
                     style={{
                       top: '100%',
                       left: 0,
                       right: 0,
                       width: '100vw',
                       marginLeft: 'calc(-50vw + 50%)',
                       paddingTop: 'var(--space-md)',
                       paddingBottom: 'var(--space-lg)',
                       pointerEvents: 'auto'
                     }}
                     onMouseEnter={() => setResourcesOpen(true)}
                     onMouseLeave={() => setResourcesOpen(false)}>
                  <div className="container">
                    <div style={{
                      background: 'var(--theme-surface-surface)',
                      borderRadius: 'var(--shape-corner-lg)',
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.12)',
                      border: '1px solid var(--theme-outline-variant)',
                      padding: 'var(--space-lg) var(--space-xl)',
                      animation: 'dropdown-appear 300ms ease-out forwards',
                      transformOrigin: 'top center',
                      margin: '0 auto',
                      maxWidth: '960px'
                    }}>
                      <style>{`
                        @keyframes dropdown-appear {
                          from {
                            opacity: 0;
                            transform: translateY(-8px) scale(0.96);
                          }
                          to {
                            opacity: 1;
                            transform: translateY(0) scale(1);
                          }
                        }
                        @keyframes item-appear {
                          from {
                            opacity: 0;
                            transform: translateX(-8px);
                          }
                          to {
                            opacity: 1;
                            transform: translateX(0);
                          }
                        }
                        .dropdown-item {
                          animation: item-appear 400ms ease-out forwards;
                          opacity: 0;
                        }
                        .dropdown-item:nth-child(1) { animation-delay: 50ms; }
                        .dropdown-item:nth-child(2) { animation-delay: 100ms; }
                        .dropdown-item:nth-child(3) { animation-delay: 150ms; }
                      `}</style>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 'var(--space-4xl)', alignItems: 'start' }}>
                        {/* Left: Description */}
                        <div style={{ paddingTop: 'var(--space-sm)' }}>
                          <h3 className="body" style={{
                            color: 'var(--theme-surface-on-surface)',
                            fontWeight: 'normal',
                            lineHeight: 1.5,
                            maxWidth: '280px'
                          }}>
                            Everything you need to stay up-to-date and get help
                          </h3>
                        </div>

                        {/* Right: Links */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0', maxWidth: '300px' }}>
                          <a href="#" className="dropdown-item flex items-center transition call-to-action--nav"
                             style={{
                               padding: 'var(--space-sm) var(--space-xs)',
                               borderRadius: 'var(--shape-corner-sm)',
                               color: 'var(--theme-surface-on-surface)',
                               gap: 'var(--space-xs)'
                             }}
                             onMouseEnter={(e) => {
                               e.currentTarget.style.background = 'var(--theme-surface-surface-container)';
                               e.currentTarget.querySelector('svg').style.transform = 'translateX(4px)';
                             }}
                             onMouseLeave={(e) => {
                               e.currentTarget.style.background = 'transparent';
                               e.currentTarget.querySelector('svg').style.transform = 'translateX(0)';
                             }}>
                            <span>Documentation</span>
                            <svg style={{
                              width: '16px',
                              height: '16px',
                              transition: 'transform 200ms ease-out'
                            }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </a>

                          <a href="#" className="dropdown-item flex items-center transition call-to-action--nav"
                             style={{
                               padding: 'var(--space-sm) var(--space-xs)',
                               borderRadius: 'var(--shape-corner-sm)',
                               color: 'var(--theme-surface-on-surface)',
                               gap: 'var(--space-xs)'
                             }}
                             onMouseEnter={(e) => {
                               e.currentTarget.style.background = 'var(--theme-surface-surface-container)';
                               e.currentTarget.querySelector('svg').style.transform = 'translateX(4px)';
                             }}
                             onMouseLeave={(e) => {
                               e.currentTarget.style.background = 'transparent';
                               e.currentTarget.querySelector('svg').style.transform = 'translateX(0)';
                             }}>
                            <span>Support</span>
                            <svg style={{
                              width: '16px',
                              height: '16px',
                              transition: 'transform 200ms ease-out'
                            }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex items-center justify-center"
          style={{
            width: '40px',
            height: '40px',
            padding: '8px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--theme-surface-on-surface)'
          }}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 z-40"
             style={{
               background: 'var(--theme-surface-surface)',
               borderTop: '1px solid var(--theme-outline-variant)',
               boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
               maxHeight: 'calc(100vh - var(--nav-height))',
               overflowY: 'auto'
             }}>
          <div className="container"
               style={{
                 padding: 'var(--space-lg) var(--space-md)'
               }}>
            <a href="#product"
               className="block call-to-action--nav transition"
               style={{
                 color: 'var(--theme-surface-on-surface)',
                 padding: 'var(--space-md) 0',
                 borderBottom: '1px solid var(--theme-outline-variant)'
               }}
               onClick={() => setMobileMenuOpen(false)}>
              Product
            </a>

            <a href="#use-cases"
               className="block call-to-action--nav transition"
               style={{
                 color: 'var(--theme-surface-on-surface)',
                 padding: 'var(--space-md) 0',
                 borderBottom: '1px solid var(--theme-outline-variant)'
               }}
               onClick={() => setMobileMenuOpen(false)}>
              Use Cases
            </a>

            <a href="#pricing"
               className="block call-to-action--nav transition"
               style={{
                 color: 'var(--theme-surface-on-surface)',
                 padding: 'var(--space-md) 0',
                 borderBottom: '1px solid var(--theme-outline-variant)'
               }}
               onClick={() => setMobileMenuOpen(false)}>
              Pricing
            </a>

            <a href="#blog"
               className="block call-to-action--nav transition"
               style={{
                 color: 'var(--theme-surface-on-surface)',
                 padding: 'var(--space-md) 0',
                 borderBottom: '1px solid var(--theme-outline-variant)'
               }}
               onClick={() => setMobileMenuOpen(false)}>
              Blog
            </a>

            <div style={{ paddingTop: 'var(--space-md)' }}>
              <p className="small" style={{
                color: 'var(--theme-surface-on-surface-variant)',
                fontWeight: 600,
                marginBottom: 'var(--space-sm)'
              }}>
                Resources
              </p>
              <a href="#"
                 className="block caption transition"
                 style={{
                   color: 'var(--theme-surface-on-surface)',
                   padding: 'var(--space-sm) 0'
                 }}
                 onClick={() => setMobileMenuOpen(false)}>
                Documentation
              </a>
              <a href="#"
                 className="block caption transition"
                 style={{
                   color: 'var(--theme-surface-on-surface)',
                   padding: 'var(--space-sm) 0'
                 }}
                 onClick={() => setMobileMenuOpen(false)}>
                Support
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
