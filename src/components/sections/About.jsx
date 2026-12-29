import React from 'react';
import styled from 'styled-components';
import Tilt from 'react-parallax-tilt';
import { FaDownload, FaAward, FaBriefcase, FaGraduationCap } from 'react-icons/fa';
import { PERSONAL_INFO } from '../../utils/constants';

const AboutSection = styled.section`
  padding: 3rem 0 4rem;

  @media screen and (min-width: 768px) {
    padding: 6rem 0 3rem;
  }
`;

const AboutContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  align-items: center;

  @media screen and (min-width: 768px) {
    grid-template-columns: 0.9fr 1.1fr;
    column-gap: 3.5rem;
  }
`;

const TiltWrapper = styled(Tilt)`
  justify-self: center;
  width: 100%;
  max-width: 280px;
  display: flex;
  justify-content: center;

  @media screen and (min-width: 768px) {
    max-width: 320px;
  }
`;

const AboutImg = styled.img`
  width: 100%;
  max-width: 260px;
  height: auto;
  border-radius: 1rem;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
  border: 4px solid var(--container-color);

  @media screen and (min-width: 768px) {
    max-width: 320px;
  }
`;

const AboutData = styled.div`
  width: 100%;
`;

const AboutDescription = styled.p`
  text-align: center;
  margin-bottom: var(--mb-2);
  line-height: 1.7;
  color: var(--text-color);
  font-size: var(--normal-font-size);

  @media screen and (min-width: 768px) {
    text-align: initial;
  }
`;

const AboutInfo = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
  margin-bottom: var(--mb-2);

  @media screen and (min-width: 480px) {
    gap: 1rem;
  }
`;

const AboutInfoBox = styled.div`
  text-align: center;
  background: var(--container-color);
  border: 1px solid var(--surface-outline);
  border-radius: 0.75rem;
  padding: 0.75rem 0.35rem;
  box-shadow: var(--shadow-light);
  transition: all 0.3s ease;

  @media screen and (min-width: 480px) {
    padding: 1rem 0.5rem;
  }

  &:hover {
    border-color: var(--first-color);
    transform: translateY(-4px);
    box-shadow: var(--shadow-glow);
  }
`;

const InfoIcon = styled.div`
  font-size: 1.25rem;
  color: var(--first-color);
  margin-bottom: 0.25rem;
`;

const AboutInfoTitle = styled.span`
  font-size: clamp(1.05rem, 3vw + 0.25rem, 1.45rem);
  font-weight: var(--font-bold);
  color: var(--title-color);
  display: block;
`;

const AboutInfoName = styled.span`
  font-size: clamp(0.65rem, 1.5vw + 0.25rem, 0.75rem);
  color: var(--text-color-light);
  display: block;
  font-weight: var(--font-medium);
  line-height: 1.3;
`;

const AboutButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;

  @media screen and (min-width: 768px) {
    justify-content: flex-start;
  }
`;

const About = () => {
  return (
    <AboutSection id="about" className="section">
      <h2 className="section__title">About Me</h2>
      <span className="section__subtitle">My background & expertise</span>

      <AboutContainer className="container">
        <TiltWrapper tiltMaxAngleX={12} tiltMaxAngleY={12} perspective={1000} scale={1.02}>
          <AboutImg src={PERSONAL_INFO.aboutImage || '/assets/about.PNG'} alt="Denis Mwanzia" />
        </TiltWrapper>

        <AboutData>
          <AboutDescription>
            Dedicated Full-Stack Web Developer & IT Specialist based in Kenya, with a Bachelor's degree in Information Technology from Kabarak University and specialized training in the MERN stack through Power Learn Project Academy. Passionate about engineering fast, resilient, and human-centric software solutions.
          </AboutDescription>

          <AboutInfo>
            <AboutInfoBox>
              <InfoIcon><FaBriefcase /></InfoIcon>
              <AboutInfoTitle>02+</AboutInfoTitle>
              <AboutInfoName>Years <br /> Experience</AboutInfoName>
            </AboutInfoBox>

            <AboutInfoBox>
              <InfoIcon><FaAward /></InfoIcon>
              <AboutInfoTitle>12+</AboutInfoTitle>
              <AboutInfoName>Completed <br /> Projects</AboutInfoName>
            </AboutInfoBox>

            <AboutInfoBox>
              <InfoIcon><FaGraduationCap /></InfoIcon>
              <AboutInfoTitle>07+</AboutInfoTitle>
              <AboutInfoName>Certifications <br /> Earned</AboutInfoName>
            </AboutInfoBox>
          </AboutInfo>

          <AboutButtons>
            <a
              download=""
              href={PERSONAL_INFO.resumeUrl || '/assets/resume.pdf'}
              className="button button--flex"
            >
              Download CV <FaDownload className="button__icon" />
            </a>
          </AboutButtons>
        </AboutData>
      </AboutContainer>
    </AboutSection>
  );
};

export default About;
