import TypingText from './TypingText';
import FloatingIcons from './FloatingIcons';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const AgenticPlatformSection = () => {
  const [sectionRef, sectionVisible] = useScrollAnimation({ threshold: 0.2 });

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{
        padding: 'var(--space-6xl) 0',
        background: 'var(--theme-surface-surface)',
        borderTop: '1px solid var(--theme-outline-variant)'
      }}
    >
      {/* Title with Typing Effect - Left Aligned */}
      <div className="container">
        <div
          className={`scroll-fade-in ${sectionVisible ? 'visible' : ''}`}
          style={{
            maxWidth: '960px',
            marginBottom: 'var(--space-6xl)'
          }}
        >
          <h2
            className="heading-3"
            style={{
              color: 'var(--theme-surface-on-surface)',
              lineHeight: 1.2
            }}
          >
            <TypingText
              text="EntropyField Mighty AI is our agentic IoT platform, evolving the device control panel into the agent-first era."
              speed={30}
              delay={300}
            />
          </h2>
        </div>
      </div>

      {/* Floating Icons - Full Width */}
      <div
        className={`w-full scroll-slide-up ${sectionVisible ? 'visible' : ''}`}
      >
        <FloatingIcons />
      </div>
    </section>
  );
};

export default AgenticPlatformSection;
