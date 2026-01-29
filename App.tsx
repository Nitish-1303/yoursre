import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { GlobalHUD } from './components/GlobalHUD';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ROICalculator } from './components/ROICalculator';
import { ExpertTimeline } from './components/ExpertTimeline';
import { DeploymentVisualizer } from './components/DeploymentVisualizer';
import { DriftDetector } from './components/DriftDetector';
import { ReliabilityQuiz } from './components/ReliabilityQuiz';
import { TechStack } from './components/TechStack';
import { Features } from './components/Features';
import { Capabilities } from './components/Capabilities';
import { DashboardPreview } from './components/DashboardPreview';
import { Pricing } from './components/Pricing';
import { ContactForm } from './components/ContactForm';
import { Security } from './components/Security';
import { Footer } from './components/Footer';
import { IntelligenceGraph } from './components/IntelligenceGraph';
import { ScenarioSimulator } from './components/ScenarioSimulator';
import { CoreFeaturesPage } from './components/CoreFeaturesPage';
import { IntegrationsPage } from './components/IntegrationsPage';
import { ScalePricingPage } from './components/ScalePricingPage';
import { ReleaseNotesPage } from './components/ReleaseNotesPage';
import { AboutPage } from './components/AboutPage';
import { CareersPage } from './components/CareersPage';
import { SupportPage } from './components/SupportPage';
import { PressPage } from './components/PressPage';
import { PrivacyPage } from './components/PrivacyPage';
import { TermsPage } from './components/TermsPage';
import { CookiePolicyPage } from './components/CookiePolicyPage';
import { GDPRPage } from './components/GDPRPage';
import { Newsletter } from './components/Newsletter';
import { LiveChat } from './components/LiveChat';
import { CookieConsent } from './components/CookieConsent';

import { StatsCounter } from './components/StatsCounter';
import { Testimonials } from './components/Testimonials';
import { InfrastructureMatrix } from './components/InfrastructureMatrix';
import { ExpertTerminal } from './components/ExpertTerminal';
import { LatencyHeatmap } from './components/LatencyHeatmap';

const App: React.FC = () => {
  const [activeRoute, setActiveRoute] = useState<string>(window.location.hash || '#home');

  useEffect(() => {
    const handleHashChange = () => {
      setActiveRoute(window.location.hash || '#home');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const timeoutId = setTimeout(() => {
      const elements = document.querySelectorAll('.reveal-anim');
      elements.forEach(el => observer.observe(el));
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [activeRoute]);

  const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="pt-24 min-h-screen">
      {children}
    </div>
  );

  const renderContent = () => {
    const routes: Record<string, React.ReactNode> = {
      '#product': (
        <PageWrapper>
          <Features />
          <ScenarioSimulator />
          <IntelligenceGraph />
          <InfrastructureMatrix />
          <ExpertTerminal />
          <LatencyHeatmap />
          <Capabilities />
          <DashboardPreview />
          <TechStack />
        </PageWrapper>
      ),
      '#core-features': <PageWrapper><CoreFeaturesPage /></PageWrapper>,
      '#integrations': <PageWrapper><IntegrationsPage /></PageWrapper>,
      '#scale-pricing': <PageWrapper><ScalePricingPage /></PageWrapper>,
      '#release-notes': <PageWrapper><ReleaseNotesPage /></PageWrapper>,
      '#about': <PageWrapper><AboutPage /></PageWrapper>,
      '#careers': <PageWrapper><CareersPage /></PageWrapper>,
      '#support': <PageWrapper><SupportPage /></PageWrapper>,
      '#press': <PageWrapper><PressPage /></PageWrapper>,
      '#privacy': <PageWrapper><PrivacyPage /></PageWrapper>,
      '#terms': <PageWrapper><TermsPage /></PageWrapper>,
      '#cookie-policy': <PageWrapper><CookiePolicyPage /></PageWrapper>,
      '#gdpr': <PageWrapper><GDPRPage /></PageWrapper>,
      '#pricing': <PageWrapper><Pricing /></PageWrapper>,
      '#contact': <PageWrapper><ContactForm /></PageWrapper>,
      '#security': <PageWrapper><Security /></PageWrapper>,
    };

    return routes[activeRoute] || (
      <>
        <Hero />
        <ExpertTimeline />
        <DashboardPreview />
        <DeploymentVisualizer />
        <Features />
        <ScenarioSimulator />
        <IntelligenceGraph />
        <DriftDetector />
        <InfrastructureMatrix />
        <ExpertTerminal />
        <LatencyHeatmap />
        <ROICalculator />
        <Capabilities />
        <ReliabilityQuiz />
        <StatsCounter />
        <Testimonials />
        <TechStack />
        <Pricing />
        <Newsletter />
        <ContactForm />
      </>
    );
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-indigo-500 selection:text-white bg-[#020617]">
      <Navbar currentRoute={activeRoute} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer />
      <GlobalHUD />

      <LiveChat />
      <CookieConsent />
      <Analytics />
    </div>
  );
};

export default App;
