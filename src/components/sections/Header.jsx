import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import {
  FaHome, FaUser, FaFileAlt, FaBriefcase, FaLaptopCode,
  FaFolderOpen, FaEnvelope, FaMoon, FaSun, FaTimes, FaTh,
} from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';
import { throttle } from '../../utils/performance';

const HeaderContainer = styled.header`
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: var(--z-fixed);
  background: var(--body-color);
  box-shadow: ${(p) => p.$scrolled ? '0 -1px 4px rgba(0,0,0,.15)' : 'none'};

  @media screen and (min-width: 768px) {
    top: 0;
    bottom: initial;
    box-shadow: ${(p) => p.$scrolled ? '0 1px 4px rgba(0,0,0,.15)' : 'none'};
  }
`;

const Nav = styled.nav`
  max-width: 968px;
  height: var(--header-height);
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 auto;
  column-gap: 1rem;
  padding: 0 1.5rem;

  @media screen and (min-width: 768px) {
    height: calc(var(--header-height) + 1.5rem);
  }

  @media screen and (min-width: 1024px) {
    max-width: 1140px;
  }
`;

const Logo = styled.a`
  color: var(--title-color);
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 1.05rem;
  font-weight: var(--font-semi-bold);
  letter-spacing: -0.035em;

  &:hover { color: var(--first-color); }

  &::before {
    content: "";
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 0.2rem;
    background: var(--accent-gradient);
    transform: rotate(45deg);
  }
`;

const NavMenu = styled.div`
  @media screen and (max-width: 767px) {
    position: fixed;
    bottom: ${(p) => p.$show ? '0' : '-100%'};
    left: 0;
    width: 100%;
    background: var(--body-color);
    padding: 2rem 1.5rem 4rem;
    box-shadow: 0 -1px 4px rgba(0,0,0,.15);
    border-radius: 1.5rem 1.5rem 0 0;
    transition: 0.3s;
  }
`;

const NavList = styled.ul`
  @media screen and (max-width: 767px) {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem 1rem;
  }
  @media screen and (min-width: 768px) {
    display: flex;
    column-gap: 2rem;
  }
`;

const NavLink = styled.a`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: var(--small-font-size);
  color: var(--title-color);
  font-weight: var(--font-medium);
  transition: color 0.2s ease;

  &:hover, &.active-link { color: var(--first-color); }

  @media screen and (min-width: 768px) {
    padding: 0.55rem 0;

    &::after {
      content: "";
      position: absolute;
      left: 50%;
      bottom: 0.15rem;
      width: 0.45rem;
      height: 0.15rem;
      border-radius: 999px;
      background: var(--accent-gradient);
      transform: translateX(-50%) scaleX(0);
      transition: transform 0.2s ease;
    }

    &.active-link::after {
      transform: translateX(-50%) scaleX(1);
    }
  }

  svg {
    font-size: 1.2rem;
    margin-bottom: 0.25rem;
    @media screen and (min-width: 768px) { display: none; }
  }
`;

const NavBtns = styled.div`
  display: flex;
  align-items: center;
  column-gap: 1rem;
`;

const IconButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: none;
  color: var(--title-color);
  font-size: 1.2rem;
  cursor: pointer;

  &:hover { color: var(--first-color); }
`;

const NavClose = styled(IconButton)`
  position: absolute;
  right: 1.3rem;
  bottom: 0.5rem;
  @media screen and (min-width: 768px) { display: none; }
`;

const NavToggle = styled(IconButton)`
  @media screen and (min-width: 768px) { display: none; }
`;

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: FaHome, target: 'home' },
  { id: 'about', label: 'About', icon: FaUser, target: 'about' },
  { id: 'skills', label: 'Skills', icon: FaFileAlt, target: 'skills' },
  { id: 'qualification', label: 'Qualification', icon: FaBriefcase, target: 'qualification' },
  { id: 'services', label: 'Services', icon: FaLaptopCode, target: 'services' },
  { id: 'portfolio', label: 'Portfolio', icon: FaFolderOpen, target: 'projects' },
  { id: 'contact', label: 'Contact', icon: FaEnvelope, target: 'contact' },
];

const Header = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY >= 80);
      const position = window.scrollY + 200;
      for (const item of NAV_ITEMS) {
        const section = document.getElementById(item.target);
        if (section && position >= section.offsetTop && position < section.offsetTop + section.clientHeight) {
          setActiveSection(item.id);
          break;
        }
      }
    };
    const throttled = throttle(handleScroll, 100);
    handleScroll();
    window.addEventListener('scroll', throttled, { passive: true });
    return () => window.removeEventListener('scroll', throttled);
  }, []);

  useEffect(() => {
    if (!showMenu) return;
    const close = (event) => event.key === 'Escape' && setShowMenu(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [showMenu]);

  const navigate = (event, target) => {
    event.preventDefault();
    setShowMenu(false);
    window.history.pushState(null, '', `#${target}`);
    requestAnimationFrame(() => {
      const element = document.getElementById(target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <HeaderContainer id="header" $scrolled={scrolled}>
      <Nav>
        <Logo href="#home" onClick={(event) => navigate(event, 'home')}>Denis</Logo>

        <NavMenu id="primary-navigation" $show={showMenu}>
          <NavList>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <NavLink
                    href={`#${item.target}`}
                    className={activeSection === item.id ? 'active-link' : ''}
                    aria-current={activeSection === item.id ? 'location' : undefined}
                    onClick={(event) => navigate(event, item.target)}
                  >
                    <Icon />
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </NavList>
          <NavClose type="button" onClick={() => setShowMenu(false)} aria-label="Close navigation">
            <FaTimes />
          </NavClose>
        </NavMenu>

        <NavBtns>
          <IconButton type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </IconButton>
          <NavToggle type="button" onClick={() => setShowMenu(true)} aria-label="Open navigation" aria-expanded={showMenu}>
            <FaTh />
          </NavToggle>
        </NavBtns>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;
