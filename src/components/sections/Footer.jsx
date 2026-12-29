import React, { useState, useEffect } from 'react';
import styled, { keyframes, css } from 'styled-components';
import {
  FaLinkedinIn,
  FaGithubAlt,
  FaTwitter,
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaDownload,
  FaTerminal,
  FaHeart,
  FaCopy,
  FaCheck,
  FaMapMarkerAlt,
  FaClock,
  FaRocket,
  FaCircle,
  FaExternalLinkAlt,
} from 'react-icons/fa';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';

// Keyframes
const pulseRadar = keyframes`
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
  70% { transform: scale(1.05); box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
`;

const shimmerBorder = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const blinkCursor = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`;

const rocketHover = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
`;

// Container with proper bottom padding on mobile for fixed navigation bar
const FooterContainer = styled.footer`
  background-color: var(--container-color);
  position: relative;
  overflow: hidden;
  color: var(--title-color);
  transition: background-color 0.4s ease, border-color 0.4s ease;
  padding-top: 4rem;
  /* Extra bottom padding on mobile screens (< 768px) to clear the bottom nav bar */
  padding-bottom: calc(var(--header-height, 3rem) + 2.5rem);

  @media screen and (min-width: 768px) {
    padding-top: 4.5rem;
    padding-bottom: 2.5rem;
  }

  /* Radiant ambient gradient line along top border */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(var(--hue-color), 69%, 61%, 0.2) 20%,
      var(--first-color) 50%,
      rgba(var(--hue-color), 69%, 61%, 0.2) 80%,
      transparent 100%
    );
    background-size: 200% auto;
    animation: ${shimmerBorder} 6s linear infinite;
  }
`;

// Inner Wrapper
const FooterInner = styled.div`
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 2.75rem;

  @media screen and (min-width: 768px) {
    padding: 0 1.5rem;
  }
`;

// Top Interactive Banner / CTA Card
const PreFooterCard = styled.div`
  background: var(--body-color);
  border: 1px solid var(--surface-outline);
  border-radius: 1.25rem;
  padding: 1.5rem 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  box-shadow: 0 10px 30px var(--shadow-light);
  position: relative;
  overflow: hidden;

  @media screen and (min-width: 480px) {
    padding: 1.75rem 1.5rem;
  }

  @media screen and (min-width: 768px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 2rem 2.5rem;
  }

  &::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 180px;
    height: 180px;
    background: radial-gradient(
      circle,
      rgba(var(--hue-color), 69%, 61%, 0.12) 0%,
      transparent 70%
    );
    pointer-events: none;
  }
`;

const PreFooterContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const PreFooterTitle = styled.h3`
  font-size: clamp(1.15rem, 3vw + 0.3rem, 1.45rem);
  font-weight: var(--font-bold);
  color: var(--title-color);
  margin: 0;

  span {
    color: var(--first-color);
  }
`;

const PreFooterSub = styled.p`
  font-size: var(--small-font-size);
  color: var(--text-color);
  margin: 0;
  max-width: 520px;
  line-height: 1.5;
`;

const PreFooterActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

const PrimaryCtaBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: var(--first-color);
  color: #ffffff;
  padding: 0.7rem 1.25rem;
  border-radius: 0.75rem;
  font-size: var(--small-font-size);
  font-weight: var(--font-semi-bold);
  text-decoration: none;
  transition: all 0.25s ease;
  white-space: nowrap;
  box-shadow: 0 4px 14px rgba(var(--hue-color), 69%, 61%, 0.35);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(var(--hue-color), 69%, 61%, 0.45);
    color: #ffffff;
  }
`;

const CopyEmailBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: var(--container-color);
  color: ${(p) => (p.$copied ? '#10b981' : 'var(--title-color)')};
  border: 1px solid ${(p) => (p.$copied ? '#10b981' : 'var(--surface-outline)')};
  padding: 0.7rem 1.15rem;
  border-radius: 0.75rem;
  font-size: var(--small-font-size);
  font-weight: var(--font-medium);
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--first-color);
    color: var(--first-color);
    transform: translateY(-2px);
  }
`;

// Main 4-Column Responsive Grid
const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.25rem;

  @media screen and (min-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
    column-gap: 2rem;
    row-gap: 2.5rem;
  }

  @media screen and (min-width: 968px) {
    grid-template-columns: 1.4fr 0.9fr 1.1fr 1fr;
    gap: 2.5rem;
  }
`;

// Brand Column
const BrandColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FooterBrandTitle = styled.h2`
  font-size: clamp(1.35rem, 3vw + 0.3rem, 1.6rem);
  font-weight: var(--font-bold);
  color: var(--title-color);
  margin: 0;

  span {
    color: var(--first-color);
  }
`;

const FooterTagline = styled.p`
  font-size: var(--small-font-size);
  color: var(--text-color);
  line-height: 1.6;
  margin: 0;
`;

// Live Availability Radar Pill
const AvailabilityBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--body-color);
  border: 1px solid var(--surface-outline);
  padding: 0.45rem 0.85rem;
  border-radius: 999px;
  width: fit-content;
  max-width: 100%;
  font-size: var(--smaller-font-size);
  font-weight: var(--font-medium);
  color: var(--title-color);
`;

const LiveRadarDot = styled.span`
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #10b981;
  display: inline-block;
  flex-shrink: 0;
  animation: ${pulseRadar} 2s infinite ease-in-out;
`;

// Live Time & Location Pill
const LocationTimeRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.65rem;
  font-size: var(--smaller-font-size);
  color: var(--text-color-light);
  margin-top: 0.2rem;
`;

const LocationItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
`;

// Links / Sections Columns
const ColumnHeader = styled.h3`
  font-size: 0.95rem;
  font-weight: var(--font-semi-bold);
  color: var(--title-color);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 1.1rem;
  position: relative;
  display: inline-block;

  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 24px;
    height: 2px;
    background: var(--first-color);
    border-radius: 2px;
  }
`;

const LinkList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
`;

const NavItemLink = styled.a`
  color: var(--text-color);
  font-size: var(--small-font-size);
  font-weight: var(--font-medium);
  text-decoration: none;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  width: fit-content;

  &:hover {
    color: var(--first-color);
    transform: translateX(4px);
  }
`;

// Tag Cloud for Skills
const TechTagCloud = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`;

const TechTag = styled.span`
  font-size: 0.72rem;
  font-weight: 500;
  padding: 0.25rem 0.55rem;
  border-radius: 0.4rem;
  background: var(--body-color);
  color: var(--title-color);
  border: 1px solid var(--surface-outline);
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--first-color);
    color: var(--first-color);
    transform: translateY(-2px);
  }
`;

// Social & Contact Column
const SocialGrid = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-wrap: wrap;
  margin-bottom: 1.25rem;
`;

const SocialIconButton = styled.a`
  width: 42px;
  height: 42px;
  border-radius: 0.75rem;
  background: var(--body-color);
  border: 1px solid var(--surface-outline);
  color: var(--title-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
  text-decoration: none;
  transition: all 0.25s ease;

  &:hover {
    background: ${(p) => p.$brandColor || 'var(--first-color)'};
    color: #ffffff;
    border-color: ${(p) => p.$brandColor || 'var(--first-color)'};
    transform: translateY(-3px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
  }
`;

const ResumeDownloadBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--body-color);
  border: 1px solid var(--surface-outline);
  color: var(--title-color);
  padding: 0.55rem 0.95rem;
  border-radius: 0.6rem;
  font-size: var(--small-font-size);
  font-weight: var(--font-medium);
  text-decoration: none;
  width: fit-content;
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--first-color);
    color: var(--first-color);
    transform: translateY(-2px);
  }
`;

// Interactive Developer Terminal Strip
const TerminalStrip = styled.div`
  background: #0d1117;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.85rem;
  padding: 0.85rem 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  font-family: 'Fira Code', monospace, Consolas, Courier;
  font-size: 0.78rem;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.25);

  @media screen and (min-width: 768px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    font-size: 0.8rem;
  }
`;

const TerminalLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #c9d1d9;
  flex-wrap: wrap;

  @media screen and (min-width: 768px) {
    flex-wrap: nowrap;
    white-space: nowrap;
  }
`;

const TerminalDotGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  margin-right: 0.35rem;
`;

const WindowDot = styled.span`
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${(p) => p.$color};
`;

const TerminalPrompt = styled.span`
  color: #58a6ff;
  font-weight: 600;
`;

const TerminalCommand = styled.span`
  color: #7ee787;
`;

const BlinkingCursor = styled.span`
  display: inline-block;
  width: 7px;
  height: 13px;
  background: #7ee787;
  vertical-align: middle;
  margin-left: 2px;
  animation: ${blinkCursor} 1s infinite;
`;

const TerminalRightStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 0.45rem;
  color: #8b949e;
  font-size: 0.72rem;
`;

// Bottom Copyright & Credits Bar
const BottomBar = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--surface-outline);
  text-align: center;

  @media screen and (min-width: 768px) {
    flex-direction: row;
    text-align: initial;
  }
`;

const CopyrightText = styled.p`
  font-size: var(--smaller-font-size);
  color: var(--text-color-light);
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-wrap: wrap;
  justify-content: center;

  @media screen and (min-width: 768px) {
    justify-content: flex-start;
  }
`;

const HeartIcon = styled(FaHeart)`
  color: #ef4444;
  font-size: 0.75rem;
`;

const BackToTopButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background: var(--body-color);
  color: var(--title-color);
  border: 1px solid var(--surface-outline);
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  font-size: var(--smaller-font-size);
  font-weight: var(--font-medium);
  cursor: pointer;
  transition: all 0.25s ease;

  &:hover {
    background: var(--first-color);
    color: #ffffff;
    border-color: var(--first-color);
    transform: translateY(-3px);
    box-shadow: 0 4px 12px rgba(var(--hue-color), 69%, 61%, 0.3);

    svg {
      animation: ${rocketHover} 0.6s ease infinite;
    }
  }
`;

// Key Competency Tags
const CORE_TECH_TAGS = [
  'MERN Stack',
  'React.js',
  'Node.js',
  'MongoDB',
  'Python',
  'GenAI (Vertex AI)',
  'AWS Cloud',
  'SQL & Databases',
  'Cybersecurity',
  'REST APIs',
];

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const scrollTo = useSmoothScroll();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [localTime, setLocalTime] = useState('');

  // Live Nairobi, Kenya Time Clock (UTC+3)
  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatted = now.toLocaleTimeString('en-US', {
          timeZone: 'Africa/Nairobi',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        });
        setLocalTime(formatted);
      } catch {
        setLocalTime('UTC+3 (EAT)');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Copy Email Handler
  const handleCopyEmail = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  const handleNavClick = (e, id) => {
    e.preventDefault();
    scrollTo(id);
  };

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <FooterContainer id="footer">
      <FooterInner>
        {/* Pre-Footer Action Banner: "Let's Build Something Exceptional" */}
        <PreFooterCard>
          <PreFooterContent>
            <PreFooterTitle>
              Have a Project in Mind or <span>Ready to Hire?</span>
            </PreFooterTitle>
            <PreFooterSub>
              I engineer robust full-stack web applications, scalable APIs, and intelligent AI integrations. Let's create something extraordinary together.
            </PreFooterSub>
          </PreFooterContent>

          <PreFooterActions>
            <PrimaryCtaBtn
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
            >
              Start a Conversation
            </PrimaryCtaBtn>

            <CopyEmailBtn
              $copied={copiedEmail}
              onClick={handleCopyEmail}
              aria-label="Copy Denis Mwanzia's email address"
            >
              {copiedEmail ? (
                <>
                  <FaCheck /> Email Copied!
                </>
              ) : (
                <>
                  <FaCopy /> Copy Email
                </>
              )}
            </CopyEmailBtn>
          </PreFooterActions>
        </PreFooterCard>

        {/* Main 4-Column Responsive Grid */}
        <FooterGrid>
          {/* Column 1: Brand & Live Availability */}
          <BrandColumn>
            <FooterBrandTitle>
              Denis <span>Mwanzia</span>
            </FooterBrandTitle>
            <FooterTagline>
              Full-Stack Web Developer & IT Specialist passionate about engineering performant, secure, and human-centric software solutions.
            </FooterTagline>

            <AvailabilityBadge>
              <LiveRadarDot />
              Available for New Roles & Projects
            </AvailabilityBadge>

            <LocationTimeRow>
              <LocationItem>
                <FaMapMarkerAlt color="var(--first-color)" /> {PERSONAL_INFO.location}
              </LocationItem>
              {localTime && (
                <LocationItem>
                  <FaClock color="var(--first-color)" /> {localTime} (EAT)
                </LocationItem>
              )}
            </LocationTimeRow>
          </BrandColumn>

          {/* Column 2: Navigation Links */}
          <div>
            <ColumnHeader>Navigation</ColumnHeader>
            <LinkList>
              <li>
                <NavItemLink
                  href="#home"
                  onClick={(e) => handleNavClick(e, 'home')}
                >
                  Home
                </NavItemLink>
              </li>
              <li>
                <NavItemLink
                  href="#about"
                  onClick={(e) => handleNavClick(e, 'about')}
                >
                  About Denis
                </NavItemLink>
              </li>
              <li>
                <NavItemLink
                  href="#skills"
                  onClick={(e) => handleNavClick(e, 'skills')}
                >
                  Technical Skills
                </NavItemLink>
              </li>
              <li>
                <NavItemLink
                  href="#qualification"
                  onClick={(e) => handleNavClick(e, 'qualification')}
                >
                  Qualifications & Certs
                </NavItemLink>
              </li>
              <li>
                <NavItemLink
                  href="#services"
                  onClick={(e) => handleNavClick(e, 'services')}
                >
                  Services Offered
                </NavItemLink>
              </li>
              <li>
                <NavItemLink
                  href="#projects"
                  onClick={(e) => handleNavClick(e, 'projects')}
                >
                  Featured Projects
                </NavItemLink>
              </li>
              <li>
                <NavItemLink
                  href="#contact"
                  onClick={(e) => handleNavClick(e, 'contact')}
                >
                  Get in Touch
                </NavItemLink>
              </li>
            </LinkList>
          </div>

          {/* Column 3: Tech Stack & Core Competencies */}
          <div>
            <ColumnHeader>Core Competencies</ColumnHeader>
            <TechTagCloud>
              {CORE_TECH_TAGS.map((tag) => (
                <TechTag key={tag}>{tag}</TechTag>
              ))}
            </TechTagCloud>
            <p
              style={{
                fontSize: 'var(--smaller-font-size)',
                color: 'var(--text-color-light)',
                marginTop: '1rem',
                lineHeight: 1.5,
              }}
            >
              Certified across MERN stack development, Google Vertex AI, AWS Cloud Infrastructure, and Cybersecurity.
            </p>
          </div>

          {/* Column 4: Social Channels & Direct Contact */}
          <div>
            <ColumnHeader>Connect</ColumnHeader>
            <SocialGrid>
              <SocialIconButton
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                $brandColor="#0a66c2"
                aria-label="Connect on LinkedIn"
                title="LinkedIn Profile"
              >
                <FaLinkedinIn />
              </SocialIconButton>

              <SocialIconButton
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                $brandColor="#24292e"
                aria-label="Explore GitHub"
                title="GitHub Profile"
              >
                <FaGithubAlt />
              </SocialIconButton>

              {SOCIAL_LINKS.twitter && SOCIAL_LINKS.twitter !== '#' && (
                <SocialIconButton
                  href={SOCIAL_LINKS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  $brandColor="#1da1f2"
                  aria-label="Follow on Twitter / X"
                  title="Twitter / X Profile"
                >
                  <FaTwitter />
                </SocialIconButton>
              )}

              <SocialIconButton
                href={`mailto:${PERSONAL_INFO.email}`}
                $brandColor="#ea4335"
                aria-label="Send an Email"
                title="Send Direct Email"
              >
                <FaEnvelope />
              </SocialIconButton>

              {PERSONAL_INFO.phone && (
                <SocialIconButton
                  href={`tel:${PERSONAL_INFO.phone}`}
                  $brandColor="#10b981"
                  aria-label="Call Denis Mwanzia"
                  title="Direct Phone Line"
                >
                  <FaPhoneAlt />
                </SocialIconButton>
              )}
            </SocialGrid>

            <ResumeDownloadBtn
              href={PERSONAL_INFO.resumeUrl || '/assets/resume.pdf'}
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaDownload /> Download Resume (.pdf)
            </ResumeDownloadBtn>
          </div>
        </FooterGrid>

        {/* Developer Terminal Easter Egg Strip */}
        <TerminalStrip>
          <TerminalLeft>
            <TerminalDotGroup>
              <WindowDot $color="#ff5f56" />
              <WindowDot $color="#ffbd2e" />
              <WindowDot $color="#27c93f" />
            </TerminalDotGroup>
            <TerminalPrompt>denis@dev:~$</TerminalPrompt>
            <TerminalCommand>git status</TerminalCommand>
            <span style={{ color: '#8b949e' }}>— On branch main: 100% committed to engineering human-centric web solutions.</span>
            <BlinkingCursor />
          </TerminalLeft>

          <TerminalRightStatus>
            <FaCircle size={8} color="#27c93f" /> System Online • All Checks Passing
          </TerminalRightStatus>
        </TerminalStrip>

        {/* Bottom Copyright & Back to Top */}
        <BottomBar>
          <CopyrightText>
            &copy; {currentYear} Denis Mwanzia. Crafted with <HeartIcon /> for full-stack excellence.
          </CopyrightText>

          <BackToTopButton
            onClick={handleBackToTop}
            aria-label="Scroll back to the top of the page"
          >
            <FaRocket /> Back to Top
          </BackToTopButton>
        </BottomBar>
      </FooterInner>
    </FooterContainer>
  );
};

export default Footer;
