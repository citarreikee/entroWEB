import { useState, useEffect, useRef } from 'react';

const ScrollStickySection = ({ sections }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibilityMap, setVisibilityMap] = useState({});
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observers = sectionRefs.current.map((ref, index) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            setVisibilityMap(prev => ({
              ...prev,
              [index]: entry.intersectionRatio
            }));

            if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
              setActiveIndex(index);
            }
          });
        },
        {
          threshold: [0, 0.25, 0.5, 0.6, 0.75, 1],
          rootMargin: '-10% 0px -10% 0px'
        }
      );

      if (ref) observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <section className="relative"
             style={{
               background: 'var(--theme-surface-surface)',
               paddingBottom: 'var(--space-3xl)',
               paddingTop: 'var(--space-7xl)'
             }}>
      <div className="container">
        {/* Mobile Layout: Simple Vertical Stack */}
        <div className="block md:hidden">
          {sections.map((section, index) => {
            const isLast = index === sections.length - 1;

            return (
              <div
                key={index}
                style={{
                  marginBottom: isLast ? 0 : 'var(--space-6xl)',
                  paddingBottom: isLast ? 0 : 'var(--space-6xl)',
                  borderBottom: isLast ? 'none' : '1px solid var(--theme-outline-variant)'
                }}
              >
                {/* Image First */}
                <div style={{ marginBottom: 'var(--space-3xl)' }}>
                  <img
                    src={section.image}
                    alt={section.title}
                    style={{
                      width: '100%',
                      height: 'auto',
                      borderRadius: 'var(--shape-corner-lg)'
                    }}
                  />
                </div>

                {/* Text Below */}
                <div>
                  <h2 className="heading-3"
                      style={{
                        color: 'var(--theme-surface-on-surface)',
                        marginBottom: 'var(--space-md)'
                      }}>
                    {section.title}
                  </h2>
                  {section.description && (
                    <p className="body"
                       style={{
                         color: 'var(--theme-surface-on-surface-variant)',
                         lineHeight: 1.6
                       }}>
                      {section.description}
                    </p>
                  )}

                  {isLast && (
                    <div style={{ marginTop: 'var(--space-3xl)' }}>
                      <button className="btn-secondary">
                        Explore Product
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Layout: Original Sticky Design */}
        <div className="hidden md:block">
          <div className="grid-row">
            {/* Left Side - Scrolling Text */}
            <div className="grid-col col-xs-4 col-sm-4 col-md-6">
              {sections.map((section, index) => {
                const visibility = visibilityMap[index] || 0;
                const showDescription = visibility > 0.6;
                const isLast = index === sections.length - 1;

                return (
                  <div
                    key={index}
                    ref={(el) => (sectionRefs.current[index] = el)}
                    className="min-h-screen flex items-center"
                    style={{ padding: 'var(--space-6xl) 0' }}
                  >
                    <div style={{ maxWidth: '640px' }}>
                      <h2 className="heading-3"
                          style={{
                            color: 'var(--theme-surface-on-surface)',
                            marginBottom: 'var(--space-md)',
                            opacity: Math.max(0.3, visibility),
                            transition: 'opacity 300ms ease-out'
                          }}>
                        {section.title}
                      </h2>
                      {section.description && (
                        <p className="body"
                           style={{
                             color: 'var(--theme-surface-on-surface-variant)',
                             lineHeight: 1.6,
                             opacity: showDescription ? 1 : 0,
                             transform: showDescription ? 'translateY(0)' : 'translateY(10px)',
                             transition: 'opacity 400ms ease-out, transform 400ms ease-out'
                           }}>
                          {section.description}
                        </p>
                      )}

                      {isLast && (
                        <div style={{ marginTop: 'var(--space-3xl)' }}>
                          <button className="btn-secondary">
                            Explore Product
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Side - Sticky Images */}
            <div className="grid-col col-xs-4 col-sm-4 col-md-6 relative sticky-left-container">
              <div className="sticky-element"
                   style={{
                     top: '20vh',
                     height: '75vh',
                     maxHeight: '900px',
                     display: 'flex',
                     alignItems: 'center',
                     justifyContent: 'center'
                   }}>
                <div className="relative w-full h-full">
                  {sections.map((section, index) => (
                    <div
                      key={index}
                      className="absolute inset-0 flex items-center justify-center"
                      style={{
                        opacity: activeIndex === index ? 1 : 0,
                        transition: 'opacity 500ms ease-out',
                        pointerEvents: activeIndex === index ? 'auto' : 'none'
                      }}
                    >
                      <img
                        src={section.image}
                        alt={section.title}
                        style={{
                          maxWidth: '100%',
                          maxHeight: '100%',
                          objectFit: 'contain',
                          borderRadius: 'var(--shape-corner-lg)',
                          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollStickySection;
