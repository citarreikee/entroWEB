const VideoSection = () => {
  return (
    <section className="relative"
             style={{
               padding: 'var(--space-3xl) 0',
               background: 'var(--theme-surface-surface)'
             }}>
      <div className="container">
        <div className="relative overflow-hidden aspect-video"
             style={{
               borderRadius: 'var(--shape-corner-lg)',
               boxShadow: '0 20px 25px rgba(0, 0, 0, 0.15)',
               background: '#000'
             }}>
          {/* Local Video */}
          <video
            className="w-full h-full"
            style={{ objectFit: 'cover' }}
            controls
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/Agent.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
