import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import styled from 'styled-components';
import { ThemeProvider } from './context/ThemeContext';
import ErrorBoundary from './components/ui/ErrorBoundary';
import ScrollProgress from './components/ui/ScrollProgress';
import ScrollToTop from './components/ui/ScrollToTop';
import Header from './components/sections/Header';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Qualification from './components/sections/Qualification';
import Services from './components/sections/Services';
import Projects from './components/sections/Projects';
import ProjectInMind from './components/sections/ProjectInMind';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';
import { SITE_BASE_URL } from './utils/constants';

const AppContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  overflow-x: hidden;
  position: relative;
  background-color: var(--body-color);
  color: var(--text-color);
  transition: background-color 0.4s ease, color 0.4s ease;
`;

const SkipLink = styled.a`
  position: absolute;
  top: -100px;
  left: 50%;
  transform: translateX(-50%);
  padding: 0.75rem 1.5rem;
  background: var(--first-color);
  color: white;
  font-weight: 600;
  border-radius: 0.5rem;
  z-index: 9999;
  transition: top 0.2s ease;

  &:focus {
    top: 1rem;
  }
`;

const MainContent = styled.main`
  outline: none;
`;

const App = () => {
  const [errorBoundaryKey, setErrorBoundaryKey] = useState(0);
  const canonicalUrl = `${SITE_BASE_URL}/`;
  const previewImage = `${SITE_BASE_URL}/assets/passport.jpg`;

  return (
    <ThemeProvider>
      <ErrorBoundary
        key={errorBoundaryKey}
        onRetry={() => setErrorBoundaryKey((k) => k + 1)}
      >
        <AppContainer>
          <Helmet>
            <title>Denis Mwanzia - Full-Stack Developer & IT Specialist</title>
            <meta
              name="description"
              content="Portfolio of Denis Mwanzia, a passionate Full-Stack Web Developer and IT Specialist based in Kenya. Showcasing projects, technical skills, and experience."
            />
            <meta
              name="keywords"
              content="web developer, full-stack developer, react, javascript, portfolio, denis mwanzia, kenya, mern stack, django, python, networking"
            />
            <meta name="author" content="Denis Mwanzia" />
            <meta name="robots" content="index, follow" />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={canonicalUrl} />
            <meta
              property="og:title"
              content="Denis Mwanzia - Full-Stack Developer & IT Specialist"
            />
            <meta
              property="og:description"
              content="Portfolio of Denis Mwanzia, a passionate Full-Stack Developer and IT Specialist based in Kenya."
            />
            <meta property="og:image" content={previewImage} />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={canonicalUrl} />
            <meta
              property="twitter:title"
              content="Denis Mwanzia - Full-Stack Developer & IT Specialist"
            />
            <meta
              property="twitter:description"
              content="Portfolio of Denis Mwanzia, a passionate Full-Stack Developer and IT Specialist based in Kenya."
            />
            <meta property="twitter:image" content={previewImage} />

            <link rel="canonical" href={canonicalUrl} />
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link
              rel="preconnect"
              href="https://fonts.gstatic.com"
              crossOrigin="anonymous"
            />
          </Helmet>

          <ScrollProgress />
          <SkipLink href="#main-content">Skip to main content</SkipLink>

          <Header />
          <MainContent id="main-content" tabIndex={-1}>
            <Hero />
            <About />
            <Skills />
            <Qualification />
            <Services />
            <Projects />
            <ProjectInMind />
            <Contact />
          </MainContent>
          <Footer />
          <ScrollToTop />
        </AppContainer>
      </ErrorBoundary>
    </ThemeProvider>
  );
};

export default App;
