# YourSRE - Expert-Led Site Reliability Engineering for Startups

A high-performance marketing website for YourSRE, a pro-active, expert-managed Site Reliability Engineering platform designed for hyper-growth startups. Features interactive animations, real-time visualizations, and a modern tech-forward design.

## Features

- **Interactive Tech Stack Visualization** - Animated particle system with audio orchestration
- **Scenario Simulator** - Real-time incident response demonstrations
- **Intelligence Graph** - Live service mesh visualization
- **Capabilities Showcase** - Comprehensive platform feature matrix
- **Pricing Calculator** - Dynamic pricing tiers with feature comparison
- **Contact Form** - Lead capture with validation
- **Security Section** - Trust and compliance information

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **GSAP** - Advanced animations and scroll effects
- **Tailwind CSS** - Utility-first styling (via inline classes)

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
├── components/          # React components
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── Capabilities.tsx
│   ├── TechStack.tsx
│   ├── IntelligenceGraph.tsx
│   ├── ScenarioSimulator.tsx
│   ├── DashboardPreview.tsx
│   ├── Pricing.tsx
│   ├── Security.tsx
│   ├── ContactForm.tsx
│   └── Footer.tsx
├── App.tsx             # Main app component with routing
├── index.tsx           # App entry point
├── types.ts            # TypeScript type definitions
├── index.html          # HTML template
└── vite.config.ts      # Vite configuration
```

## Key Components

- **TechStack** - Interactive layered architecture visualization with particle effects and audio feedback
- **IntelligenceGraph** - Real-time service mesh graph with animated connections
- **ScenarioSimulator** - Incident response timeline with live status updates
- **Capabilities** - Feature grid showcasing platform capabilities
- **Pricing** - Tiered pricing with feature comparison matrix

## License

Private - All rights reserved
