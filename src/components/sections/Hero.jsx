import React from 'react';
import styled from 'styled-components';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { FaLinkedinIn, FaGithubAlt, FaArrowDown, FaEnvelope } from 'react-icons/fa';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';

const HomeSection = styled.section`
  padding: 2.5rem 0 3.5rem;
  min-height: 100vh;
  display: flex;
  align-items: center;

  @media screen and (min-width: 768px) {
    padding: 5.25rem 0 4rem;
  }
`;

const HomeGrid = styled.div`
  display: grid;
  gap: 1.25rem;
  grid-template-areas:
    "portrait"
    "intro"
    "social";

  @media screen and (min-width: 768px) {
    grid-template-columns: 40px minmax(0, 1fr) 220px;
    column-gap: 2rem;
    row-gap: 1rem;
    align-items: center;
    grid-template-areas:
      "social intro portrait"
      ". scroll .";
  }

  @media screen and (min-width: 1024px) {
    max-width: 968px;
    grid-template-columns: 48px minmax(0, 1fr) 300px;
    column-gap: 3rem;
  }

  @media screen and (min-width: 1280px) {
    max-width: 1140px;
    grid-template-columns: 48px minmax(0, 1fr) 320px;
  }
`;

const Social = styled.div`
  grid-area: social;
  display: grid;
  grid-template-columns: repeat(3, max-content);
  column-gap: 1.5rem;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 0;

  @media screen and (min-width: 768px) {
    grid-template-columns: max-content;
    grid-template-rows: repeat(3, max-content);
    row-gap: 1.5rem;
    justify-content: initial;
    padding: 0;
  }
`;

const SocialLink = styled.a`
  font-size: 1.25rem;
  color: var(--first-color);
  transition: 0.3s;

  &:hover { color: var(--first-color-alt); }
`;

const Data = styled(motion.div)`
  grid-area: intro;
  min-width: 0;
  text-align: center;

  @media screen and (min-width: 768px) {
    align-self: center;
    text-align: left;
  }
`;

const Title = styled.h1`
  font-size: clamp(2rem, 5vw, var(--big-font-size));
  line-height: 1.15;
  margin-bottom: var(--mb-0-75);
  text-wrap: balance;

  @media screen and (min-width: 768px) {
    font-size: clamp(2.2rem, 4vw, 3rem);
  }
`;

const Subtitle = styled.h3`
  font-size: clamp(1rem, 2.2vw, var(--h3-font-size));
  color: var(--text-color);
  font-weight: var(--font-medium);
  line-height: 1.45;
  margin-bottom: var(--mb-0-75);
  text-wrap: balance;
`;

const Description = styled.p`
  max-width: 38rem;
  margin: 0 auto var(--mb-2);
  line-height: 1.7;

  @media screen and (min-width: 768px) {
    margin-left: 0;
    margin-right: 0;
  }
`;

const Blob = styled(motion.div)`
  grid-area: portrait;
  width: 200px;
  height: 200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 0;
    background: var(--first-color-second);
    mask: url('/assets/alexa/blob.svg?v=2') center / contain no-repeat;
    -webkit-mask: url('/assets/alexa/blob.svg?v=2') center / contain no-repeat;
  }

  @media screen and (min-width: 568px) {
    width: 280px;
    height: 280px;
  }

  @media screen and (min-width: 768px) {
    grid-column: 3 / 4;
    grid-row: 1 / 2;
  }

  @media screen and (min-width: 1024px) {
    width: 320px;
    height: 320px;
  }
`;

const Portrait = styled.img`
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center 18%;
  mask: url('/assets/alexa/blob.svg?v=2') center / contain no-repeat;
  -webkit-mask: url('/assets/alexa/blob.svg?v=2') center / contain no-repeat;
`;

const Scroll = styled.div`
  display: none;

  @media screen and (min-width: 768px) {
    display: block;
    grid-area: scroll;
  }
`;

const ScrollLink = styled.a`
  display: inline-flex;
  align-items: center;
  column-gap: 0.25rem;
  color: var(--first-color);
  font-size: var(--small-font-size);
  cursor: pointer;

  &:hover { color: var(--first-color-alt); }
`;

const ContactButton = styled.a`
  @media screen and (max-width: 767px) {
    margin-left: auto;
    margin-right: auto;
  }
`;

const Hero = () => {
  const scrollTo = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 140, damping: 22 });
  const y = useSpring(pointerY, { stiffness: 140, damping: 22 });

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 8);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 6);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <HomeSection id="home" className="section">
      <HomeGrid className="container grid">
        <Social>
          <SocialLink href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></SocialLink>
          <SocialLink href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithubAlt /></SocialLink>
          <SocialLink href={`mailto:${PERSONAL_INFO.email}`} aria-label="Email"><FaEnvelope /></SocialLink>
        </Social>

        <Data
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: 'easeOut' }}
        >
          <Title>Hi, I&apos;m Denis</Title>
          <Subtitle>Full-Stack Developer & IT Specialist</Subtitle>
          <Description>
            I build useful web applications, practical AI systems and dependable network solutions.
          </Description>
          <ContactButton
            href="#contact"
            className="button button--flex"
            onClick={(event) => {
              event.preventDefault();
              scrollTo('contact');
            }}
          >
            Contact Me
            <FaEnvelope className="button__icon" />
          </ContactButton>
        </Data>

        <Blob
          style={{ x, y }}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: 'easeOut' }}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
        >
          <Portrait src="/assets/passport-cutout.png?v=5" alt="Denis Mwanzia" fetchpriority="high" />
        </Blob>

        <Scroll>
          <ScrollLink href="#about" onClick={(event) => { event.preventDefault(); scrollTo('about'); }}>
            Scroll Down
            <FaArrowDown />
          </ScrollLink>
        </Scroll>
      </HomeGrid>
    </HomeSection>
  );
};

export default Hero;
