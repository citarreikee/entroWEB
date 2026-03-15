import { Routes, Route } from 'react-router-dom';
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
import BlogPost from './components/BlogPost'
import ScrollToTop from './components/ScrollToTop'

function HomePage() {
  // Scroll sticky sections configuration
  const scrollStickySections = [
    {
      title: "An AI Control Panel",
      description: "Mighty AI's Editor view offers a unified dashboard with real-time ambient insights and configurable agent priorities for holistic spatial management.",
      image: "/panel.png"
    },
    {
      title: "Adaptive & Proactive",
      description: "Anticipates user needs and executes dynamic, context-aware automations beyond rigid if-then rules.",
      image: "/proactive.png"
    },
    {
      title: "Natural User Interaction",
      description: "Intuitively integrates interaction across devices and applications to guide and refine the smart ambient experience.",
      image: "/natural.png"
    },
    {
      title: "Cross-device Agents",
      description: "Synchronizes agentic control across your entire device ecosystem to enable seamless, whole-space scenarios.",
      image: "/device.png"
    },
    {
      title: "Reflective Learning",
      description: "Continuously integrates feedback from daily interactions to align with and adapt to user preferences over time.",
      image: "/learning.png"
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

      {/* Blog Section */}
      <div id="blog">
        <BlogSection />
      </div>

      {/* Pricing Section */}
      <div id="pricing">
        <PricingSection />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<><ScrollToTop /><HomePage /></>} />
      <Route path="/blog/:slug" element={<><ScrollToTop /><BlogPost /></>} />
    </Routes>
  )
}

export default App
