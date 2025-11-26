import { useState } from 'react';

const DeveloperCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const developers = [
    {
      type: 'Smart Device Maker',
      description: 'Seamlessly integrate your devices into a proactive ecosystem and unlock value through intelligent, cross-device scenarios.',
      image: '/maker.png',
    },
    {
      type: 'Home User',
      description: 'Experience a new standard of luxury living with ambient intelligence that anticipates your needs and adapts to your life.',
      image: '/home.jpg',
    },
    {
      type: 'Property & Business',
      description: 'Transform commercial spaces by deploying intelligent environments that enhance operational efficiency and create new revenue streams.',
      image: '/bussiness.JPG',
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % developers.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + developers.length) % developers.length);
  };

  return (
    <section className="relative"
             style={{
               padding: '72px 0 var(--space-6xl)',
               background: 'var(--theme-surface-surface)',
               borderTop: '1px solid var(--theme-outline-variant)'
             }}>
      <div className="container">
        <div className="flex items-start justify-between"
             style={{ marginBottom: 'var(--space-3xl)', alignItems: 'flex-start' }}>
          <div>
            <h2 className="heading-3"
                style={{
                  color: 'var(--theme-surface-on-surface)',
                  marginBottom: 'var(--space-sm)'
                }}>
              Built for the
            </h2>
            <p className="heading-3"
               style={{ color: 'var(--theme-surface-on-surface)' }}>
              spatial intelligence era
            </p>
          </div>

          {/* Right-aligned paragraph */}
          <p className="caption hidden md:block"
             style={{
               color: 'var(--theme-surface-on-surface-variant)',
               maxWidth: '480px',
               textAlign: 'right',
               lineHeight: 1.6,
               paddingTop: 0
             }}>
            Mighty is built for a seamless smart experience, whether you're a device maker crafting the next generation of AI-native hardware, a home user seeking an effortlessly intelligent space, or a business transforming physical environments into competitive advantages.
          </p>
        </div>
      </div>

      {/* Mobile Layout: Simple Vertical Stack */}
      <div className="block md:hidden">
        <div className="container">
          {developers.map((dev, index) => (
            <div
              key={index}
              style={{
                marginBottom: index === developers.length - 1 ? 0 : 'var(--space-6xl)',
                paddingBottom: index === developers.length - 1 ? 0 : 'var(--space-6xl)',
                borderBottom: index === developers.length - 1 ? 'none' : '1px solid var(--theme-outline-variant)'
              }}
            >
              {/* Image First */}
              <div
                style={{
                  width: '100%',
                  aspectRatio: '16/9',
                  borderRadius: 'var(--space-xl)',
                  overflow: 'hidden',
                  marginBottom: 'var(--space-lg)'
                }}>
                <img
                  src={dev.image}
                  alt={dev.type}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>

              {/* Text Below */}
              <div>
                <h3 className="body"
                    style={{
                      color: 'var(--theme-surface-on-surface)',
                      fontWeight: 500,
                      marginBottom: 'var(--space-sm)'
                    }}>
                  {dev.type}
                </h3>
                <p className="caption"
                   style={{
                     color: 'var(--theme-surface-on-surface-variant)',
                     marginBottom: 'var(--space-md)',
                     lineHeight: 1.6
                   }}>
                  {dev.description}
                </p>
                <a href="#" className="arrow-link caption"
                   style={{ color: 'var(--theme-surface-on-surface)' }}>
                  View case
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop Layout: Carousel with Buttons */}
      <div className="hidden md:block">
        <div className="container">
          {/* Carousel Images */}
          <div className="relative overflow-visible"
               style={{ marginBottom: 'var(--space-xl)' }}>
            <div
              className="flex transition"
              style={{
                transform: `translateX(calc(-${currentSlide} * (70% + var(--space-lg))))`,
                transitionProperty: 'transform',
                transitionDuration: '500ms',
                transitionTimingFunction: 'var(--ease-in-out-cubic)',
                marginLeft: 0,
                gap: 'var(--space-lg)'
              }}
            >
              {developers.map((dev, index) => (
                <div
                  key={index}
                  className="flex-shrink-0"
                  style={{
                    width: '70%'
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      aspectRatio: '16/9',
                      borderRadius: 'var(--space-xl)',
                      overflow: 'hidden'
                    }}>
                    <img
                      src={dev.image}
                      alt={dev.type}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Text and Navigation in same row - Constrained to 70% to match carousel card width */}
          <div style={{ width: '70%' }}>
            <div className="flex items-start justify-between"
                 style={{ marginBottom: 'var(--space-lg)' }}>
              <div style={{ flex: 1 }}>
                <h3 className="body"
                    style={{
                      color: 'var(--theme-surface-on-surface)',
                      fontWeight: 500,
                      marginBottom: 'var(--space-sm)'
                    }}>
                  {developers[currentSlide].type}
                </h3>
                <p className="caption"
                   style={{
                     color: 'var(--theme-surface-on-surface-variant)',
                     marginBottom: 'var(--space-md)',
                     lineHeight: 1.6,
                     maxWidth: '640px'
                   }}>
                  {developers[currentSlide].description}
                </p>
                <a href="#" className="arrow-link caption"
                   style={{ color: 'var(--theme-surface-on-surface)' }}>
                  View case
                </a>
              </div>

              {/* Navigation Buttons - Aligned with first image right edge */}
              <div className="carousel-nav" style={{ flexShrink: 0 }}>
                <button onClick={prevSlide}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button onClick={nextSlide}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeveloperCarousel;
