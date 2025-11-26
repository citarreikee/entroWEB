import { useScrollAnimation } from '../hooks/useScrollAnimation';

const BlogSection = () => {
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.3 });
  const [card1Ref, card1Visible] = useScrollAnimation({ threshold: 0.2 });
  const [card2Ref, card2Visible] = useScrollAnimation({ threshold: 0.2 });

  const blogs = [
    {
      title: 'Nano Banana Pro in Google Antigravity',
      date: 'Nov 21, 2025',
      category: 'Product',
      image: 'bg-black',
      content: (
        <div className="flex flex-col items-center justify-center h-full text-white"
             style={{ padding: 'var(--space-xl)' }}>
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-blue-600 rounded"
               style={{ marginBottom: 'var(--space-md)' }}></div>
          <h3 className="heading-7" style={{ color: 'white', marginBottom: 'var(--space-sm)' }}>
            Google Antigravity
          </h3>
          <p className="body" style={{ color: 'white' }}>x</p>
          <p className="heading-7" style={{ color: 'white' }}>Nano Banana Pro🍌</p>
        </div>
      ),
    },
    {
      title: 'Introducing Google Antigravity',
      date: 'Nov 19, 2025',
      category: 'Product',
      image: 'bg-gradient-to-br from-gray-900 to-black',
      content: (
        <div className="flex items-center justify-center h-full"
             style={{ padding: 'var(--space-xl)' }}>
          <div className="w-40 h-40 bg-gradient-to-br from-blue-500 via-purple-500 to-blue-600" style={{
            clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)',
            borderRadius: '10%'
          }}></div>
        </div>
      ),
    },
  ];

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
          className={`flex items-center justify-between scroll-fade-in ${titleVisible ? 'visible' : ''}`}
          style={{ marginBottom: 'var(--space-3xl)' }}
        >
          <h2 className="heading-3" style={{ color: 'var(--theme-surface-on-surface)' }}>
            Latest Blogs
          </h2>
          <button className="btn-secondary" style={{ padding: '10px 20px' }}>
            View blog
          </button>
        </div>

        <div className="grid-row" style={{ marginBottom: 'var(--space-3xl)' }}>
          {blogs.map((blog, index) => {
            const cardRef = index === 0 ? card1Ref : card2Ref;
            const cardVisible = index === 0 ? card1Visible : card2Visible;
            const staggerClass = index === 0 ? '' : 'stagger-2';

            return (
              <div
                key={index}
                ref={cardRef}
                className={`grid-col col-xs-4 col-sm-2 col-md-3 cursor-pointer group scroll-scale ${staggerClass} ${cardVisible ? 'visible' : ''}`}
              >
                {/* Blog Image - Square */}
                <div className={`w-full aspect-square ${blog.image} overflow-hidden`}
                     style={{
                       borderRadius: 'var(--shape-corner-md)',
                       marginBottom: 'var(--space-md)'
                     }}>
                  {blog.content}
                </div>

                {/* Blog Info */}
                <div>
                  <h3 className="heading-8 transition"
                      style={{
                        color: 'var(--theme-surface-on-surface)',
                        marginBottom: 'var(--space-sm)'
                      }}>
                    {blog.title}
                  </h3>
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
                  <a href="#" className="arrow-link caption"
                     style={{ color: 'var(--theme-surface-on-surface)' }}>
                    Read blog
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation using carousel-nav */}
        <div className="carousel-nav">
          <button>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
