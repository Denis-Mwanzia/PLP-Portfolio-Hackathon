import React from 'react';
import styled, { keyframes } from 'styled-components';
import {
  FaLinkedinIn,
  FaGithubAlt,
  FaPaperPlane,
  FaMouse,
  FaArrowDown,
} from 'react-icons/fa';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';

const HomeSection = styled.section`
  padding: 2rem 0 4rem;

  @media screen and (min-width: 768px) {
    padding: 6rem 0 2rem;
  }
`;

const HomeContainer = styled.div`
  width: 100%;
  gap: 1.5rem;

  @media screen and (min-width: 768px) {
    row-gap: 4rem;
  }
`;

const HomeContent = styled.div`
  display: grid;
  grid-template-columns: max-content 1fr;
  column-gap: 1.25rem;
  row-gap: 2rem;
  padding-top: 1.5rem;
  align-items: center;

  @media screen and (min-width: 568px) {
    grid-template-columns: max-content 1fr 1fr;
    column-gap: 2rem;
    padding-top: 3.5rem;
  }

  @media screen and (min-width: 768px) {
    padding-top: 4.5rem;
    column-gap: 2.5rem;
  }
`;

const HomeSocial = styled.div`
  display: grid;
  grid-template-columns: max-content;
  row-gap: 1.25rem;
`;

const HomeSocialIcon = styled.a`
  font-size: 1.3rem;
  color: var(--first-color);
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--body-color);
  border: 1px solid var(--surface-outline);
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: #ffffff;
    background: var(--first-color);
    border-color: var(--first-color);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(var(--hue-color), 69%, 61%, 0.3);
  }
`;

const HomeImg = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 100%;
`;

const BlobSvg = styled.svg`
  width: 100%;
  max-width: 190px;
  height: auto;
  fill: var(--first-color);
  filter: drop-shadow(0 10px 20px rgba(var(--hue-color), 69%, 61%, 0.2));

  @media screen and (min-width: 400px) {
    max-width: 220px;
  }

  @media screen and (min-width: 568px) {
    max-width: 250px;
  }

  @media screen and (min-width: 768px) {
    max-width: 320px;
  }
`;

const HomeData = styled.div`
  grid-column: 1 / -1;

  @media screen and (min-width: 568px) {
    grid-column: initial;
  }
`;

const HomeTitle = styled.h1`
  font-size: clamp(1.75rem, 5vw + 0.5rem, 3rem);
  line-height: 1.2;
  margin-bottom: var(--mb-0-75);
  color: var(--title-color);
  font-weight: var(--font-bold);
  word-break: break-word;
`;

const HomeSubtitle = styled.h3`
  font-size: clamp(1rem, 2.5vw + 0.25rem, 1.35rem);
  color: var(--first-color);
  font-weight: var(--font-medium);
  margin-bottom: var(--mb-0-75);
`;

const HomeDescription = styled.p`
  margin-bottom: var(--mb-2);
  color: var(--text-color);
  line-height: 1.65;
  font-size: var(--normal-font-size);
  max-width: 480px;
`;

const HomeScroll = styled.div`
  display: none;

  @media screen and (min-width: 768px) {
    display: block;
  }
`;

const HomeScrollButton = styled.a`
  color: var(--first-color);
  transition: .3s;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: var(--font-medium);
  font-size: var(--small-font-size);

  &:hover {
    transform: translateY(.25rem);
    color: var(--first-color-alt);
  }
`;

const bounce = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(4px);
  }
`;

const AnimatedArrow = styled(FaArrowDown)`
  animation: ${bounce} 1.5s infinite;
`;

const Hero = () => {
  const scrollTo = useSmoothScroll();

  const handleScrollClick = (e, targetId) => {
    e.preventDefault();
    scrollTo(targetId);
  };

  return (
    <HomeSection id="home" className="section">
      <HomeContainer className="container grid">
        <HomeContent>
          <HomeSocial>
            <HomeSocialIcon
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </HomeSocialIcon>
            <HomeSocialIcon
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithubAlt />
            </HomeSocialIcon>
          </HomeSocial>

          <HomeImg>
            <BlobSvg viewBox="0 0 200 187" xmlns="http://www.w3.org/2000/svg">
              <mask id="mask0" maskType="alpha">
                <path d="M190.312 36.4879C206.582 62.1187 201.309 102.826 182.328 134.186C163.346 165.547 130.807 187.559 90.4656 186.972C50.1242 186.385 2.01168 163.2 0.0521367 122.569C-1.90741 81.938 42.2862 23.8617 84.1486 6.00201C126.011 -11.8577 174.041 10.857 190.312 36.4879Z" />
              </mask>
              <g mask="url(#mask0)">
                <path d="M190.312 36.4879C206.582 62.1187 201.309 102.826 182.328 134.186C163.346 165.547 130.807 187.559 90.4656 186.972C50.1242 186.385 2.01168 163.2 0.0521367 122.569C-1.90741 81.938 42.2862 23.8617 84.1486 6.00201C126.011 -11.8577 174.041 10.857 190.312 36.4879Z" />
                <image
                  x="12"
                  y="18"
                  width="180"
                  height="180"
                  href="/assets/passport.jpg"
                />
              </g>
            </BlobSvg>
          </HomeImg>

          <HomeData>
            <HomeTitle>Hi, I'm {PERSONAL_INFO.name}</HomeTitle>
            <HomeSubtitle>{PERSONAL_INFO.title}</HomeSubtitle>
            <HomeDescription>
              High level experience in full-stack web development and IT
              infrastructure, delivering quality digital solutions and production-grade applications.
            </HomeDescription>
            <a
              href="#contact"
              className="button button--flex"
              onClick={(e) => handleScrollClick(e, 'contact')}
            >
              Contact Me <FaPaperPlane className="button__icon" />
            </a>
          </HomeData>
        </HomeContent>

        <HomeScroll>
          <HomeScrollButton
            href="#about"
            onClick={(e) => handleScrollClick(e, 'about')}
          >
            <FaMouse style={{ fontSize: '1.25rem' }} />
            <span>Scroll down</span>
            <AnimatedArrow />
          </HomeScrollButton>
        </HomeScroll>
      </HomeContainer>
    </HomeSection>
  );
};

export default Hero;
