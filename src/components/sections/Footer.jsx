import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { FaCodeBranch, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants';

const REPO_URL = 'https://github.com/Denis-Mwanzia/PLP-Portfolio-Hackathon';

const TERMINAL_COMMANDS = [
  {
    cmd: 'whoami',
    output:
      'Full-stack builder & ex-fiber tech turning real-world problems into resilient software.',
  },
  {
    cmd: 'colophon',
    output:
      'React 18 · Vite 5 · Styled Components · Framer Motion · Hosted on Netlify.',
  },
  {
    cmd: 'origin',
    output:
      'Engineered in Nairobi, Kenya — built with clean commits and attention to detail.',
  },
  {
    cmd: 'coffee',
    output:
      '2 cups deep. Current bug count is inversely proportional to caffeine levels.',
  },
  {
    cmd: 'status',
    output:
      'Open to full-time roles & interesting collaborations. Scroll up to reach out.',
  },
];

// Keyframes
const pulseDot = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.65); }
  70% { box-shadow: 0 0 0 7px rgba(16, 185, 129, 0); }
  100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
`;

const shimmerBorder = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const blinkCursor = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`;

// Styled Components
const FooterContainer = styled.footer`
  background-color: var(--container-color);
  position: relative;
  overflow: hidden;
  color: var(--title-color);
  transition: background-color 0.4s ease, color 0.4s ease;
  padding-top: 3rem;
  /* Clear fixed mobile bottom navigation bar */
  padding-bottom: calc(var(--header-height, 3rem) + 2rem);

  @media screen and (min-width: 768px) {
    padding-top: 3.5rem;
    padding-bottom: 2rem;
  }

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

const FooterInner = styled.div`
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;

  @media screen and (min-width: 768px) {
    padding: 0 1.5rem;
  }
`;

const MainRow = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
  align-items: stretch;

  @media screen and (min-width: 820px) {
    grid-template-columns: 1fr 1.35fr;
    gap: 2.5rem;
    align-items: center;
  }
`;

const IdentityPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
`;

const Wordmark = styled.h2`
  font-size: clamp(1.35rem, 3vw + 0.25rem, 1.65rem);
  font-weight: var(--font-bold);
  color: var(--title-color);
  letter-spacing: -0.02em;
  margin: 0;

  span {
    color: var(--first-color);
  }
`;

const StatusRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
`;

const StatusPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  background: var(--body-color);
  border: 1px solid var(--surface-outline);
  font-size: var(--smaller-font-size);
  font-weight: var(--font-medium);
  color: var(--title-color);
`;

const StatusDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
  background: ${(p) => (p.$online ? '#10b981' : '#f59e0b')};
  animation: ${(p) => (p.$online ? pulseDot : 'none')} 2s infinite ease-in-out;
`;

const LiveClock = styled.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: var(--smaller-font-size);
  color: var(--text-color-light);
`;

const PersonalNote = styled.p`
  font-size: var(--small-font-size);
  color: var(--text-color);
  line-height: 1.6;
  max-width: 420px;
  margin: 0;
`;

// Interactive Mini-Terminal
const TerminalCard = styled.div`
  background: #0d1117;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.9rem;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
  font-family: ui-monospace, SFMono-Regular, 'Fira Code', Menlo, Consolas, monospace;
`;

const TerminalChrome = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.6rem 0.9rem;
  background: rgba(255, 255, 255, 0.04);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`;

const Dots = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const Dot = styled.span`
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${(p) => p.$color};
`;

const TerminalTitle = styled.span`
  font-size: 0.7rem;
  color: #8b949e;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const TerminalBody = styled.div`
  padding: 0.95rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const CommandLine = styled.div`
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  color: #c9d1d9;
  flex-wrap: wrap;
`;

const Prompt = styled.span`
  color: #58a6ff;
  font-weight: 600;
`;

const CmdText = styled.span`
  color: #7ee787;
`;

const Cursor = styled.span`
  display: inline-block;
  width: 7px;
  height: 13px;
  background: #7ee787;
  animation: ${blinkCursor} 1s infinite;
`;

const TerminalOutput = styled.p`
  margin: 0;
  font-size: 0.78rem;
  line-height: 1.55;
  color: #c9d1d9;
  min-height: 2.4em;
`;

const ChipRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding-top: 0.35rem;
  border-top: 1px dashed rgba(255, 255, 255, 0.1);
`;

const CmdChip = styled.button`
  background: ${(p) =>
    p.$active ? 'rgba(88, 166, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)'};
  color: ${(p) => (p.$active ? '#79c0ff' : '#8b949e')};
  border: 1px solid
    ${(p) =>
      p.$active ? 'rgba(88, 166, 255, 0.45)' : 'rgba(255, 255, 255, 0.08)'};
  border-radius: 0.4rem;
  padding: 0.25rem 0.6rem;
  font-family: inherit;
  font-size: 0.72rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: #f0f6fc;
    border-color: rgba(88, 166, 255, 0.5);
    background: rgba(88, 166, 255, 0.14);
  }
`;

// Bottom Colophon Bar
const BottomBar = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 0.9rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--surface-outline);
  text-align: center;

  @media screen and (min-width: 640px) {
    flex-direction: row;
    text-align: initial;
  }
`;

const Copyright = styled.p`
  font-size: var(--smaller-font-size);
  color: var(--text-color-light);
  margin: 0;
`;

const UtilityLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 1.15rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const UtilityLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: var(--smaller-font-size);
  font-weight: var(--font-medium);
  color: var(--text-color);
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: var(--first-color);
    transform: translateY(-1px);
  }
`;

const getNairobiStatus = () => {
  try {
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', {
      timeZone: 'Africa/Nairobi',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
    const hour24 = Number(
      new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Nairobi',
        hour: '2-digit',
        hour12: false,
      }).format(now),
    );
    return { time, online: hour24 >= 8 && hour24 < 20 };
  } catch {
    return { time: 'UTC+3 (EAT)', online: true };
  }
};

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [nairobi, setNairobi] = useState(getNairobiStatus);
  const [activeCmd, setActiveCmd] = useState(TERMINAL_COMMANDS[0]);

  useEffect(() => {
    const interval = setInterval(() => setNairobi(getNairobiStatus()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <FooterContainer id="footer">
      <FooterInner>
        <MainRow>
          <IdentityPanel>
            <Wordmark>
              {PERSONAL_INFO.name}
              <span>.</span>
            </Wordmark>

            <StatusRow>
              <StatusPill>
                <StatusDot $online={nairobi.online} />
                {nairobi.online ? 'Online hours' : 'After hours'} · Nairobi
              </StatusPill>
              <LiveClock aria-label="Current local time in Nairobi">
                {nairobi.time} EAT
              </LiveClock>
            </StatusRow>

            <PersonalNote>
              Always down to talk shop about clean APIs, fiber infrastructure,
              and practical AI.
            </PersonalNote>
          </IdentityPanel>

          <TerminalCard aria-label="Interactive developer colophon terminal">
            <TerminalChrome>
              <Dots aria-hidden="true">
                <Dot $color="#ff5f56" />
                <Dot $color="#ffbd2e" />
                <Dot $color="#27c93f" />
              </Dots>
              <TerminalTitle>denis@portfolio — colophon</TerminalTitle>
            </TerminalChrome>

            <TerminalBody>
              <CommandLine>
                <Prompt>~$</Prompt>
                <CmdText>{activeCmd.cmd}</CmdText>
                <Cursor aria-hidden="true" />
              </CommandLine>

              <TerminalOutput aria-live="polite">
                {activeCmd.output}
              </TerminalOutput>

              <ChipRow role="group" aria-label="Terminal commands">
                {TERMINAL_COMMANDS.map((item) => {
                  const isActive = activeCmd.cmd === item.cmd;
                  return (
                    <CmdChip
                      key={item.cmd}
                      type="button"
                      $active={isActive}
                      aria-pressed={isActive}
                      onClick={() => setActiveCmd(item)}
                    >
                      $ {item.cmd}
                    </CmdChip>
                  );
                })}
              </ChipRow>
            </TerminalBody>
          </TerminalCard>
        </MainRow>

        <BottomBar>
          <Copyright>
            &copy; {currentYear} {PERSONAL_INFO.name} — Crafted with React,
            Vite &amp; Styled Components.
          </Copyright>

          <UtilityLinks>
            <UtilityLink
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaCodeBranch aria-hidden="true" /> View Source
            </UtilityLink>
            <UtilityLink
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <FaGithub aria-hidden="true" /> GitHub
            </UtilityLink>
            <UtilityLink
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <FaLinkedinIn aria-hidden="true" /> LinkedIn
            </UtilityLink>
          </UtilityLinks>
        </BottomBar>
      </FooterInner>
    </FooterContainer>
  );
};

export default Footer;
