import React from 'react';
import styled from 'styled-components';
import Tilt from 'react-parallax-tilt';
import { FaDownload, FaAward, FaBriefcase, FaGraduationCap } from 'react-icons/fa';
import { PERSONAL_INFO } from '../../utils/constants';

const AboutSection = styled.section`
  padding: 2rem 0 4rem;
`;

const AboutContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: center;

  @media screen and (min-width: 768px) {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    column-gap: clamp(1.5rem, 4vw, 3.5rem);
  }
`;

const TiltWrapper = styled(Tilt)`
  justify-self: center;
  width: min(100%, 260px);
  display: flex;
  justify-content: center;

  @media screen and (min-width: 768px) {
    width: min(100%, 320px);
  }
`;

const AboutImg = styled.img`
  width: 100%;
  max-width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: center 18%;
  border: 0;
  border-radius: 0;
  box-shadow: none;
`;

const AboutData = styled.div`
  width: 100%;
  min-width: 0;
`;

const AboutDescription = styled.p`
  text-align: center;
  margin-bottom: var(--mb-2);
  line-height: 1.75;
  color: var(--text-color);
  font-size: var(--normal-font-size);
  max-width: 42rem;
  margin-left: auto;
  margin-right: auto;

  @media screen and (min-width: 768px) {
    text-align: initial;
    margin-left: 0;
    margin-right: 0;
  }
`;

const AboutInfo = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.25rem;
  margin-bottom: var(--mb-2);

  @media screen and (min-width: 480px) {
    gap: 1rem;
  }

  @media screen and (min-width: 768px) {
    gap: 0.5rem;
  }
`;

const AboutInfoBox = styled.div`
  text-align: center;
  min-width: 0;
  padding: 0.75rem 0.25rem;
  transition: all 0.3s ease;

  @media screen and (min-width: 480px) {
    padding: 1rem 0.5rem;
  }

  &:hover {
    transform: translateY(-4px);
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
  font-size: clamp(0.68rem, 1.2vw + 0.25rem, 0.75rem);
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
            I am a full-stack developer and IT specialist with a Bachelor of Science
            in Information Technology, MERN training through Power Learn Project,
            and hands-on experience across software, AI and network infrastructure.
            I build practical products with a strong bias toward usability,
            maintainability and measurable outcomes.
          </AboutDescription>

          <AboutInfo>
            <AboutInfoBox>
              <InfoIcon><FaBriefcase /></InfoIcon>
              <AboutInfoTitle>Since 2023</AboutInfoTitle>
              <AboutInfoName>Professional <br /> Experience</AboutInfoName>
            </AboutInfoBox>

            <AboutInfoBox>
              <InfoIcon><FaAward /></InfoIcon>
              <AboutInfoTitle>5</AboutInfoTitle>
              <AboutInfoName>Selected <br /> Projects</AboutInfoName>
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
