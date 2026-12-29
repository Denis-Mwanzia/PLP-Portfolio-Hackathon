import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import {
  FaHome,
  FaUser,
  FaFileAlt,
  FaBriefcase,
  FaLaptopCode,
  FaFolderOpen,
  FaEnvelope,
  FaMoon,
  FaSun,
  FaTimes,
  FaTh,
} from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';
import { throttle } from '../../utils/performance';

const HeaderContainer = styled.header`
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: var(--z-fixed);
  background-color: var(--body-color);
  box-shadow: ${(p) => (p.$scrolled ? '0 -1px 4px rgba(0, 0, 0, 0.15)' : 'none')};
  transition: all 0.4s ease;

  @media screen and (min-width: 768px) {
    top: 0;
    bottom: initial;
    padding: 0 1rem;
    box-shadow: ${(p) => (p.$scrolled ? '0 -1px 10px rgba(0, 0, 0, 0.15)' : 'none')};
  }
`;

const Nav = styled.nav`
  max-width: 1140px;
  width: 100%;
  height: var(--header-height);
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 auto;
  padding: 0 1rem;

  @media screen and (min-width: 768px) {
    height: calc(var(--header-height) + 1.5rem);
    padding: 0 1.5rem;
  }
`;

const Logo = styled.a`
  color: var(--title-color);
  font-weight: var(--font-medium);
  font-size: 1.1rem;
  transition: color 0.3s ease;
  white-space: nowrap;

  &:hover {
    color: var(--first-color);
  }
`;

const NavMenu = styled.div`
  @media screen and (max-width: 767px) {
    position: fixed;
    bottom: ${(p) => (p.$show ? '0' : '-100%')};
    left: 0;
    width: 100%;
    background-color: var(--body-color);
    padding: 2rem 1rem 3.5rem;
    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.15);
    border-radius: 1.5rem 1.5rem 0 0;
    border-top: 1px solid var(--surface-outline);
    transition: bottom 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    z-index: var(--z-fixed);
  }

  @media screen and (min-width: 768px) {
    margin-left: auto;
  }
`;

const NavList = styled.ul`
  @media screen and (max-width: 767px) {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem 0.5rem;
  }

  @media screen and (min-width: 768px) {
    display: flex;
    column-gap: 1.5rem;
  }

  @media screen and (min-width: 1024px) {
    column-gap: 2rem;
  }
`;

const NavItem = styled.li``;

const NavLink = styled.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: var(--small-font-size);
  color: var(--title-color);
  font-weight: var(--font-medium);
  transition: color 0.3s ease;

  &:hover,
  &.active-link {
    color: var(--first-color);
  }

  svg {
    font-size: 1.2rem;
    margin-bottom: 0.25rem;

    @media screen and (min-width: 768px) {
      display: none;
    }
  }
`;

const NavBtns = styled.div`
  display: flex;
  align-items: center;
  column-gap: 1rem;

  @media screen and (min-width: 768px) {
    margin-left: 1.5rem;
  }

  @media screen and (min-width: 1024px) {
    margin-left: 2rem;
  }
`;

const ChangeThemeBtn = styled.button`
  font-size: 1.25rem;
  color: var(--title-color);
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.3s ease, transform 0.3s ease;

  &:hover {
    color: var(--first-color);
    transform: rotate(15deg);
  }
`;

const NavToggleBtn = styled.button`
  font-size: 1.1rem;
  cursor: pointer;
  color: var(--title-color);
  background: none;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: var(--first-color);
  }

  @media screen and (min-width: 768px) {
    display: none;
  }
`;

const NavCloseBtn = styled.button`
  position: absolute;
  right: 1.3rem;
  bottom: 0.5rem;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--first-color);
  background: none;
  border: none;

  &:hover {
    color: var(--first-color-alt);
  }

  @media screen and (min-width: 768px) {
    display: none;
  }
`;

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: FaHome, target: 'home' },
  { id: 'about', label: 'About', icon: FaUser, target: 'about' },
  { id: 'skills', label: 'Skills', icon: FaFileAlt, target: 'skills' },
  { id: 'qualification', label: 'Qualification', icon: FaBriefcase, target: 'qualification' },
  { id: 'services', label: 'Services', icon: FaLaptopCode, target: 'services' },
  { id: 'portfolio', label: 'Projects', icon: FaFolderOpen, target: 'projects' },
  { id: 'contact', label: 'Contact', icon: FaEnvelope, target: 'contact' },
];

const Header = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);

      const sections = NAV_ITEMS
        .map((item) => document.getElementById(item.target))
        .filter(Boolean);

      const scrollPosition = window.pageYOffset + 200;

      for (const section of sections) {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (
          scrollPosition >= sectionTop &&
          scrollPosition < sectionTop + sectionHeight
        ) {
          const item = NAV_ITEMS.find((n) => n.target === section.id);
          if (item) setActiveSection(item.id);
          break;
        }
      }
    };

    const throttledScroll = throttle(handleScroll, 100);
    handleScroll();
    window.addEventListener('scroll', throttledScroll, { passive: true });
    return () => window.removeEventListener('scroll', throttledScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setShowMenu(false);
    const element = document.getElementById(targetId);
    if (element) {
      const headerHeight = window.innerWidth >= 768 ? 60 : 0;
      const targetPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition < 0 ? 0 : targetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <HeaderContainer id="header" $scrolled={scrolled}>
      <Nav>
        <Logo href="#home" onClick={(e) => handleNavClick(e, 'home')}>
          Denis
        </Logo>

        <NavMenu $show={showMenu}>
          <NavList>
            {NAV_ITEMS.map((item) => {
              const IconComponent = item.icon;
              const isActive = activeSection === item.id;
              return (
                <NavItem key={item.id}>
                  <NavLink
                    href={`#${item.target}`}
                    className={isActive ? 'active-link' : ''}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleNavClick(e, item.target)}
                  >
                    <IconComponent />
                    {item.label}
                  </NavLink>
                </NavItem>
              );
            })}
          </NavList>
          <NavCloseBtn
            onClick={() => setShowMenu(false)}
            aria-label="Close navigation"
          >
            <FaTimes />
          </NavCloseBtn>
        </NavMenu>

        <NavBtns>
          <ChangeThemeBtn
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </ChangeThemeBtn>

          <NavToggleBtn
            onClick={() => setShowMenu(true)}
            aria-label="Open navigation"
            aria-expanded={showMenu}
          >
            <FaTh />
          </NavToggleBtn>
        </NavBtns>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;
