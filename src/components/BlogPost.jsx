import { useParams, Link } from 'react-router-dom';
import Navigation from './Navigation';
import Footer from './Footer';
import { blogPosts } from '../data/blogData';

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="relative min-h-screen bg-white">
        <Navigation />
        <div className="container" style={{ paddingTop: '160px', paddingBottom: 'var(--space-6xl)' }}>
          <h1 className="heading-3" style={{ color: 'var(--theme-surface-on-surface)' }}>
            Blog post not found
          </h1>
          <Link to="/" className="arrow-link caption" style={{ color: 'var(--theme-text-link-states-enabled)', marginTop: 'var(--space-lg)' }}>
            Back to home
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  // Split content into paragraphs and handle markdown-style formatting
  const renderContent = (content) => {
    const sections = content.split('\n\n');
    let imageInserted = { automation: false, home: false, technology: false, architecture: false };

    return sections.map((section, index) => {
      // Handle headers (##)
      if (section.startsWith('## ')) {
        const headerText = section.replace('## ', '');
        const elements = [
          <h2 key={index} className="heading-5" style={{
            color: 'var(--theme-surface-on-surface)',
            marginTop: 'var(--space-4xl)',
            marginBottom: 'var(--space-lg)',
            lineHeight: 1.3
          }}>
            {headerText}
          </h2>
        ];

        // Insert images after specific headers
        if (post.images) {
          if (headerText === 'The Trap of Automation' && post.images.automation && !imageInserted.automation) {
            imageInserted.automation = true;
            elements.push(
              <div key={`img-${index}`} style={{
                marginTop: 'var(--space-3xl)',
                marginBottom: 'var(--space-3xl)',
                borderRadius: 'var(--shape-corner-lg)',
                overflow: 'hidden'
              }}>
                <img
                  src={post.images.automation}
                  alt="Smart Home Automation"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block'
                  }}
                />
              </div>
            );
          } else if (headerText === 'A New Definition of "Home"' && post.images.home && !imageInserted.home) {
            imageInserted.home = true;
            elements.push(
              <div key={`img-${index}`} style={{
                marginTop: 'var(--space-3xl)',
                marginBottom: 'var(--space-3xl)',
                borderRadius: 'var(--shape-corner-lg)',
                overflow: 'hidden'
              }}>
                <img
                  src={post.images.home}
                  alt="Modern Smart Home"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block'
                  }}
                />
              </div>
            );
          } else if (headerText === 'The Core Challenge: LLMs in the Physical World' && post.images.technology && !imageInserted.technology) {
            imageInserted.technology = true;
            elements.push(
              <div key={`img-${index}`} style={{
                marginTop: 'var(--space-3xl)',
                marginBottom: 'var(--space-3xl)',
                borderRadius: 'var(--shape-corner-lg)',
                overflow: 'hidden'
              }}>
                <img
                  src={post.images.technology}
                  alt="AI Technology"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block'
                  }}
                />
              </div>
            );
          } else if (headerText === 'The Brain Architecture: Memory & Reflection' && post.images.architecture && !imageInserted.architecture) {
            imageInserted.architecture = true;
            elements.push(
              <div key={`img-${index}`} style={{
                marginTop: 'var(--space-3xl)',
                marginBottom: 'var(--space-3xl)',
                borderRadius: 'var(--shape-corner-lg)',
                overflow: 'hidden'
              }}>
                <img
                  src={post.images.architecture}
                  alt="AI Architecture"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block'
                  }}
                />
              </div>
            );
          }
        }

        return elements;
      }

      // Handle subheaders (###)
      if (section.startsWith('### ')) {
        const headerText = section.replace('### ', '');
        return (
          <h3 key={index} className="heading-7" style={{
            color: 'var(--theme-surface-on-surface)',
            marginTop: 'var(--space-3xl)',
            marginBottom: 'var(--space-md)',
            fontWeight: 600,
            lineHeight: 1.4
          }}>
            {headerText}
          </h3>
        );
      }

      // Handle bullet points
      if (section.includes('• ')) {
        const items = section.split('\n').filter(line => line.trim());
        return (
          <ul key={index} style={{
            marginTop: 'var(--space-lg)',
            marginBottom: 'var(--space-lg)',
            paddingLeft: 'var(--space-xl)',
            listStyle: 'none'
          }}>
            {items.map((item, i) => {
              const cleanedItem = item.replace('• ', '').trim();
              // Check if item has bold formatting
              const parts = cleanedItem.split('**');
              return (
                <li key={i} className="body" style={{
                  color: 'var(--theme-surface-on-surface-variant)',
                  lineHeight: 1.7,
                  marginBottom: 'var(--space-sm)',
                  position: 'relative',
                  paddingLeft: 'var(--space-lg)'
                }}>
                  <span style={{
                    position: 'absolute',
                    left: 0,
                    color: 'var(--theme-text-link-states-enabled)'
                  }}>•</span>
                  {parts.map((part, j) => (
                    j % 2 === 0 ? part : <strong key={j} style={{ fontWeight: 600, color: 'var(--theme-surface-on-surface)' }}>{part}</strong>
                  ))}
                </li>
              );
            })}
          </ul>
        );
      }

      // Regular paragraphs
      if (section.trim()) {
        // Handle bold text within paragraphs
        const parts = section.split('**');
        return (
          <p key={index} className="body" style={{
            color: 'var(--theme-surface-on-surface-variant)',
            lineHeight: 1.7,
            marginTop: 'var(--space-lg)',
            marginBottom: 'var(--space-lg)'
          }}>
            {parts.map((part, i) => (
              i % 2 === 0 ? part : <strong key={i} style={{ fontWeight: 600, color: 'var(--theme-surface-on-surface)' }}>{part}</strong>
            ))}
          </p>
        );
      }

      return null;
    });
  };

  return (
    <div className="relative min-h-screen bg-white">
      <Navigation />

      {/* Blog Post Content */}
      <article style={{
        paddingTop: '160px',
        paddingBottom: 'var(--space-7xl)',
        background: 'var(--theme-surface-surface)'
      }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {/* Back Link */}
            <Link to="/#blog" className="arrow-link caption" style={{
              color: 'var(--theme-text-link-states-enabled)',
              marginBottom: 'var(--space-3xl)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-xs)'
            }}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to blog
            </Link>

            {/* Category & Date */}
            <div className="flex items-center small" style={{
              gap: 'var(--space-sm)',
              color: 'var(--theme-surface-on-surface-variant)',
              marginBottom: 'var(--space-lg)'
            }}>
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.category}</span>
            </div>

            {/* Title */}
            <h1 className="heading-2" style={{
              color: 'var(--theme-surface-on-surface)',
              lineHeight: 1.2,
              marginBottom: 'var(--space-lg)'
            }}>
              {post.title}
            </h1>

            {/* Subtitle */}
            <p className="heading-7" style={{
              color: 'var(--theme-surface-on-surface-variant)',
              lineHeight: 1.5,
              marginBottom: 'var(--space-5xl)',
              fontWeight: 400
            }}>
              {post.subtitle}
            </p>

            {/* Hero Image */}
            {post.heroImage && (
              <div style={{
                marginBottom: 'var(--space-5xl)',
                borderRadius: 'var(--shape-corner-lg)',
                overflow: 'hidden',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
              }}>
                <img
                  src={post.heroImage}
                  alt={post.title}
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block'
                  }}
                />
              </div>
            )}

            {/* Divider */}
            <div style={{
              height: '1px',
              background: 'var(--theme-outline-variant)',
              marginBottom: 'var(--space-4xl)'
            }} />

            {/* Content */}
            <div>
              {renderContent(post.content)}
            </div>

            {/* Bottom Divider */}
            <div style={{
              height: '1px',
              background: 'var(--theme-outline-variant)',
              marginTop: 'var(--space-5xl)',
              marginBottom: 'var(--space-3xl)'
            }} />

            {/* CTA */}
            <div style={{
              background: 'var(--theme-surface-surface-container)',
              padding: 'var(--space-3xl)',
              borderRadius: 'var(--shape-corner-lg)',
              textAlign: 'center'
            }}>
              <p className="body" style={{
                color: 'var(--theme-surface-on-surface-variant)',
                marginBottom: 'var(--space-lg)'
              }}>
                Ready to wake up your home? Join the Mighty AI ecosystem today.
              </p>
              <Link to="/#download">
                <button className="btn-primary">
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default BlogPost;
