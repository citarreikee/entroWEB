import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { blogPosts } from '../data/blogData';

const BlogSection = () => {
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.3 });
  const [card1Ref, card1Visible] = useScrollAnimation({ threshold: 0.2 });
  const [card2Ref, card2Visible] = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="relative"
             style={{
               paddingTop: '72px',
               paddingBottom: 'var(--space-6xl)',
               background: 'var(--theme-surface-surface)',
               borderTop: '1px solid var(--theme-outline-variant)'
             }}>
      <div className="container">
        <div
          ref={titleRef}
          className={`scroll-fade-in ${titleVisible ? 'visible' : ''}`}
          style={{ marginBottom: 'var(--space-3xl)' }}
        >
          <h2 className="heading-3" style={{ color: 'var(--theme-surface-on-surface)' }}>
            Latest Blogs
          </h2>
        </div>

        <div className="grid-row" style={{ marginBottom: 'var(--space-3xl)' }}>
          {blogPosts.map((blog, index) => {
            const cardRef = index === 0 ? card1Ref : card2Ref;
            const cardVisible = index === 0 ? card1Visible : card2Visible;
            const staggerClass = index === 0 ? '' : 'stagger-2';

            return (
              <Link
                key={blog.id}
                to={`/blog/${blog.slug}`}
                ref={cardRef}
                className={`grid-col col-xs-4 col-sm-2 col-md-3 cursor-pointer group scroll-scale ${staggerClass} ${cardVisible ? 'visible' : ''}`}
                style={{ textDecoration: 'none' }}
              >
                {/* Blog Preview Card */}
                <div className="w-full aspect-square bg-gradient-to-br from-blue-50 to-purple-50 overflow-hidden"
                     style={{
                       borderRadius: 'var(--shape-corner-md)',
                       marginBottom: 'var(--space-md)',
                       padding: 'var(--space-3xl)',
                       display: 'flex',
                       flexDirection: 'column',
                       justifyContent: 'space-between',
                       border: '1px solid var(--theme-outline-variant)',
                       transition: 'transform 300ms ease-out, box-shadow 300ms ease-out'
                     }}
                     onMouseEnter={(e) => {
                       e.currentTarget.style.transform = 'translateY(-4px)';
                       e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
                     }}
                     onMouseLeave={(e) => {
                       e.currentTarget.style.transform = 'translateY(0)';
                       e.currentTarget.style.boxShadow = 'none';
                     }}>
                  <div>
                    <div className="small" style={{
                      color: 'var(--theme-text-link-states-enabled)',
                      marginBottom: 'var(--space-md)',
                      fontWeight: 600
                    }}>
                      {blog.category}
                    </div>
                    <h3 className="heading-7" style={{
                      color: 'var(--theme-surface-on-surface)',
                      lineHeight: 1.3
                    }}>
                      {blog.title.split(':')[0]}
                    </h3>
                  </div>
                  <div className="caption" style={{
                    color: 'var(--theme-surface-on-surface-variant)',
                    lineHeight: 1.5
                  }}>
                    {blog.subtitle}
                  </div>
                </div>

                {/* Blog Info */}
                <div>
                  <div className="flex items-center small"
                       style={{
                         gap: 'var(--space-sm)',
                         color: 'var(--theme-surface-on-surface-variant)',
                         marginBottom: 'var(--space-sm)'
                       }}>
                    <span>{blog.date}</span>
                    <span>•</span>
                    <span>{blog.category}</span>
                  </div>
                  <span className="arrow-link caption"
                     style={{ color: 'var(--theme-surface-on-surface)' }}>
                    Read blog
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
