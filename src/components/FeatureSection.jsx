import TypingText from './TypingText';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const FeatureSection = ({ title, description, children, reverse = false, useTyping = false }) => {
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.2 });
  const [contentRef, contentVisible] = useScrollAnimation({ threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  return (
    <section className="relative"
             style={{
               padding: 'var(--space-6xl) 0',
               background: 'var(--theme-surface-surface)',
               borderTop: '1px solid var(--theme-outline-variant)'
             }}>
      <div className="container">
        <div className={`grid-row ${reverse ? 'flex-row-reverse' : ''}`}
             style={{
               alignItems: 'center'
             }}>
          <div
            ref={titleRef}
            className={`grid-col col-xs-4 col-sm-4 col-md-6 scroll-fade-in ${titleVisible ? 'visible' : ''}`}
            style={{ maxWidth: '640px' }}
          >
            <h2 className="heading-3"
                style={{
                  color: 'var(--theme-surface-on-surface)',
                  marginBottom: 'var(--space-lg)'
                }}>
              {useTyping ? (
                <TypingText text={title} speed={30} delay={300} />
              ) : (
                title
              )}
            </h2>
            {description && (
              <p className="body"
                 style={{
                   color: 'var(--theme-surface-on-surface-variant)',
                   lineHeight: 1.6
                 }}>
                {description}
              </p>
            )}
          </div>
          <div
            ref={contentRef}
            className={`grid-col col-xs-4 col-sm-4 col-md-6 flex items-center justify-center scroll-slide-left ${contentVisible ? 'visible' : ''}`}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
