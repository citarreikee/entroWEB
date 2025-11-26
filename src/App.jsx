import Navigation from './components/Navigation'
import Hero from './components/Hero'
import VideoSection from './components/VideoSection'
import AgenticPlatformSection from './components/AgenticPlatformSection'
import ScrollStickySection from './components/ScrollStickySection'
import FloatingIcons from './components/FloatingIcons'
import CodeEditorMockup from './components/CodeEditorMockup'
import AgentInterface from './components/AgentInterface'
import InboxMockup from './components/InboxMockup'
import DeveloperCarousel from './components/DeveloperCarousel'
import PricingSection from './components/PricingSection'
import BlogSection from './components/BlogSection'
import DownloadCTA from './components/DownloadCTA'
import Footer from './components/Footer'

function App() {
  // Scroll sticky sections configuration
  const scrollStickySections = [
    {
      title: "An AI Control Panel",
      description: "EntropyField Mighty's Editor view offers a unified dashboard with real-time ambient insights and configurable agent priorities for holistic spatial management.",
      image: "/editor_suggestions.png"
    },
    {
      title: "Adaptive & Proactive",
      description: "Anticipates user needs and executes dynamic, context-aware automations beyond rigid if-then rules.",
      image: "/task_based.png"
    },
    {
      title: "Natural User Interaction",
      description: "Intuitively integrates interaction across devices and applications to guide and refine the smart ambient experience.",
      image: "/browser_use.png"
    },
    {
      title: "Cross-device Agents",
      description: "Synchronizes agentic control across your entire device ecosystem to enable seamless, whole-space scenarios.",
      image: "/implementation_comment.png"
    },
    {
      title: "Reflective Learning",
      description: "Continuously integrates feedback from daily interactions to align with and adapt to user preferences over time.",
      image: "/inbox.png"
    }
  ];

  return (
    <div className="relative min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <div id="home" className="relative">
        <Hero />
      </div>

      {/* Video Section */}
      <div id="product">
        <VideoSection />
      </div>

      {/* Feature: Agentic Platform */}
      <AgenticPlatformSection />

      {/* Scroll Sticky Sections */}
      <ScrollStickySection sections={scrollStickySections} />

      {/* Developer Carousel */}
      <div id="use-cases">
        <DeveloperCarousel />
      </div>

      {/* Pricing Section */}
      <div id="pricing">
        <PricingSection />
      </div>

      {/* Blog Section */}
      <div id="blog">
        <BlogSection />
      </div>

      {/* Download CTA */}
      <div id="download">
        <DownloadCTA />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
