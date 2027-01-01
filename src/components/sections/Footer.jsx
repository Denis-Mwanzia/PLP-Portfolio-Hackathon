import React from 'react';
import styled from 'styled-components';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants';

const FooterContainer = styled.footer`
  background: var(--first-color-second);
  padding: 2.5rem 0 5.5rem;
  text-align: center;

  @media screen and (min-width: 768px) {
    padding: 3.5rem 0;
    text-align: initial;
  }
`;

const FooterInner = styled.div`
  display: grid;
  row-gap: 1.5rem;

  @media screen and (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    align-items: center;
    column-gap: 2rem;
    row-gap: 2rem;
  }

  @media screen and (min-width: 1024px) {
    max-width: 968px;
  }
`;

const Name = styled.a`
  color: #fff;
  font-size: var(--h1-font-size);
  margin-bottom: var(--mb-0-25);
  display: inline-block;
  line-height: 1.2;

  &:hover {
    color: var(--first-color-lighter);
  }
`;

const Subtitle = styled.span`
  color: #fff;
  font-size: var(--smaller-font-size);
  display: block;
`;

const Links = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: center;
  row-gap: 0.65rem;

  @media screen and (min-width: 768px) {
    align-items: center;
    justify-content: center;
  }
`;

const FooterLink = styled.a`
  color: #fff;
  transition: 0.3s;
  &:hover { color: var(--first-color-lighter); }
`;

const Social = styled.div`
  display: flex;
  column-gap: 1.25rem;
  justify-content: center;

  @media screen and (min-width: 768px) {
    justify-content: end;
  }
`;

const SocialLink = styled.a`
  color: #fff;
  font-size: 1.25rem;
  &:hover { color: var(--first-color-lighter); }
`;

const Copyright = styled.p`
  grid-column: 1 / -1;
  text-align: center;
  color: var(--first-color-lighter);
  font-size: var(--smaller-font-size);
  margin-top: 0.5rem;
`;

const Footer = () => (
  <FooterContainer id="footer">
    <FooterInner className="container">
      <div>
        <Name href="#home">{PERSONAL_INFO.name}</Name>
        <Subtitle>Full-Stack Developer</Subtitle>
      </div>

      <Links>
        <li><FooterLink href="#services">Services</FooterLink></li>
        <li><FooterLink href="#projects">Portfolio</FooterLink></li>
        <li><FooterLink href="#contact">Contact</FooterLink></li>
      </Links>

      <Social>
        <SocialLink href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></SocialLink>
        <SocialLink href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></SocialLink>
      </Social>

      <Copyright>&copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</Copyright>
    </FooterInner>
  </FooterContainer>
);

export default Footer;
