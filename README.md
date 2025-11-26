# Google Antigravity Clone

A pixel-perfect clone of the Google Antigravity website built with React and Tailwind CSS.

## Features

This project recreates the entire Google Antigravity landing page with:

- **Animated Particle Background** - Canvas-based particle animation system
- **Navigation Header** - Fully functional dropdown menus for Use Cases and Resources
- **Hero Section** - Large headline with CTA buttons and particle effects
- **Video Embed Section** - YouTube video placeholder with custom styling
- **Feature Sections** - Multiple feature showcases with alternating layouts
- **Floating Icons Animation** - Animated floating icons representing IDE features
- **Code Editor Mockup** - Detailed VSCode-style editor with syntax highlighting
- **Agent Interface Mockups** - Multiple mockups showing the AI agent workflow
- **Inbox/Mission Control** - Task management interface mockup
- **Developer Carousel** - Interactive carousel showcasing different developer personas
- **Pricing Section** - Animated gradient borders on pricing cards
- **Blog Section** - Blog cards with custom graphics
- **Download CTA** - Full-width download section with particle effects
- **Footer** - Complete footer with navigation links

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

1. Navigate to the project directory:
```bash
cd antigravity-clone
```

2. Install dependencies:
```bash
npm install --cache /tmp/.npm-cache
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── ParticleBackground.jsx    # Animated particle background
│   ├── Navigation.jsx             # Header with dropdowns
│   ├── Hero.jsx                   # Hero section
│   ├── VideoSection.jsx           # Video embed
│   ├── FeatureSection.jsx         # Reusable feature section
│   ├── FloatingIcons.jsx          # Floating icons animation
│   ├── CodeEditorMockup.jsx       # Code editor UI
│   ├── AgentInterface.jsx         # Agent workflow UI
│   ├── InboxMockup.jsx            # Mission control UI
│   ├── DeveloperCarousel.jsx      # Developer personas carousel
│   ├── PricingSection.jsx         # Pricing cards
│   ├── BlogSection.jsx            # Blog cards
│   ├── DownloadCTA.jsx            # Download section
│   └── Footer.jsx                 # Footer
├── App.jsx                        # Main app component
├── index.css                      # Global styles with Tailwind
└── main.jsx                       # App entry point
```

## Components Overview

### ParticleBackground
Canvas-based particle system that creates floating particles moving upward. Configurable density and color.

### Navigation
Sticky navigation bar with:
- Logo and branding
- Dropdown menus (Use Cases, Resources)
- Download button

### Hero
Full-screen hero section with:
- Large headline text
- Two CTA buttons
- Particle background overlay

### FeatureSection
Reusable component for feature showcases with:
- Title and description
- Children components (mockups, animations)
- Alternating left/right layouts

### Animations
- Particle systems using Canvas API
- CSS keyframe animations for floating icons
- Gradient border animations on pricing cards
- Hover effects and transitions throughout

## Build for Production

```bash
npm run build
```

The optimized production build will be created in the `dist` folder.

## Preview Production Build

```bash
npm run preview
```

## Customization

The project uses Tailwind CSS for styling. You can customize:

- Colors in `tailwind.config.js`
- Global styles in `src/index.css`
- Component-specific styles in individual component files

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Best viewed on desktop (responsive design can be added)

## License

This is a educational project created for learning purposes.
