import React, { useEffect, useState } from 'react';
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
  const previewImage = `${SITE_BASE_URL}/assets/og-image.jpg`;

  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.slice(1);
      if (!hash) return;

      requestAnimationFrame(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ block: 'start' });
        }
      });
    };

    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);
    return () => window.removeEventListener('hashchange', scrollToHash);
  }, []);

  return (
    <ThemeProvider>
      <ErrorBoundary
        key={errorBoundaryKey}
        onRetry={() => setErrorBoundaryKey((k) => k + 1)}
      >
        <AppContainer>
          <Helmet>
            <title>Denis Mwanzia | Full-Stack Developer & IT Specialist</title>
            <meta
              name="description"
              content="Denis Mwanzia is a Nairobi-based full-stack developer and IT specialist building React, Django, MERN, AI and network infrastructure solutions."
            />
            <meta
              name="keywords"
              content="Denis Mwanzia, Nairobi web developer, full-stack developer, React, MERN, Django, Python, AI, networking"
            />
            <meta name="author" content="Denis Mwanzia" />
            <meta name="robots" content="index, follow" />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={canonicalUrl} />
            <meta
              property="og:title"
              content="Denis Mwanzia | Full-Stack Developer & IT Specialist"
            />
            <meta
              property="og:description"
              content="Selected software projects across web development, practical AI and network infrastructure."
            />
            <meta property="og:image" content={previewImage} />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={canonicalUrl} />
            <meta
              property="twitter:title"
              content="Denis Mwanzia | Full-Stack Developer & IT Specialist"
            />
            <meta
              property="twitter:description"
              content="Selected software projects across web development, practical AI and network infrastructure."
            />
            <meta property="twitter:image" content={previewImage} />

            <link rel="canonical" href={canonicalUrl} />
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link
              rel="preconnect"
              href="https://fonts.gstatic.com"
              crossOrigin="anonymous"
            />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <script type="application/ld+json">{JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Denis Mwanzia',
              url: canonicalUrl,
              jobTitle: 'Full-Stack Developer and IT Specialist',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Nairobi',
                addressCountry: 'Kenya',
              },
              sameAs: [
                'https://www.linkedin.com/in/denis-mwanzia',
                'https://github.com/Denis-Mwanzia',
              ],
              knowsAbout: [
                'React',
                'Django',
                'MERN',
                'Python',
                'Machine Learning',
                'Network Infrastructure',
              ],
            })}</script>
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
