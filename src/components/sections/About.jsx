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
  position: relative;
  justify-self: center;
  width: min(100%, 300px);
  display: flex;
  justify-content: center;

  &::after {
    content: '';
    position: absolute;
    z-index: 0;
    inset: 2% -0.5rem;
    opacity: 0.14;
    background-image: radial-gradient(circle, var(--first-color) 1px, transparent 1.25px);
    background-size: 10px 10px;
    -webkit-mask-image: radial-gradient(ellipse at center, #000 20%, transparent 78%);
    mask-image: radial-gradient(ellipse at center, #000 20%, transparent 78%);
    pointer-events: none;
    transition: opacity 220ms ease, transform 220ms ease;
  }

  &:hover::after {
    opacity: 1;
    filter: drop-shadow(0 0 4px var(--first-color));
    transform: scale(1.05);
  }

  @media screen and (min-width: 768px) {
    width: min(100%, 360px);
  }
`;

const AboutImg = styled.img`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 100%;
  object-fit: contain;
  object-position: center bottom;
  border: 0;
  border-radius: 0;
  filter: drop-shadow(0 12px 16px rgba(23, 33, 31, 0.14));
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
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem;
  margin-bottom: var(--mb-2);
`;

const AboutInfoFeature = styled.div`
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 1rem;
  min-width: 0;
  min-height: 7.5rem;
  padding: 1rem 1.15rem;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 0.95rem;
  color: #ffffff;
  background: linear-gradient(125deg, var(--first-color-second), var(--first-color));

  &::after {
    content: '';
    position: absolute;
    z-index: -1;
    width: 8rem;
    height: 8rem;
    top: -4.5rem;
    right: -2.5rem;
    border: 1px solid rgba(255, 255, 255, 0.22);
    border-radius: 50%;
    box-shadow: 0 0 0 1rem rgba(255, 255, 255, 0.06),
      0 0 0 2rem rgba(255, 255, 255, 0.04);
    pointer-events: none;
  }
`;

const AboutInfoBox = styled.div`
  min-width: 0;
  min-height: 6rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.45rem;
  padding: 0.75rem 0.85rem;
  border: 1px solid var(--surface-outline);
  border-radius: 0.85rem;
  background: var(--container-color);
  transition: transform 0.25s ease, border-color 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    border-color: var(--first-color);
  }
`;

const AboutInfoBoxTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

const InfoIcon = styled.div`
  width: 1.65rem;
  height: 1.65rem;
  display: grid;
  place-items: center;
  border-radius: 0.5rem;
  background: var(--badge-bg);
  color: var(--first-color);
  font-size: 0.85rem;
  flex-shrink: 0;
`;

const AboutInfoEyebrow = styled.span`
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin-bottom: 0.35rem;
  color: rgba(255, 255, 255, 0.78);
  font-size: 0.62rem;
  font-weight: var(--font-semi-bold);
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

const AboutInfoTitle = styled.span`
  font-size: clamp(1.45rem, 3vw, 1.8rem);
  font-weight: var(--font-bold);
  color: var(--title-color);
  display: block;
  line-height: 1;
  font-variant-numeric: tabular-nums;
`;

const AboutInfoFeatureTitle = styled.span`
  display: block;
  font-size: clamp(2.8rem, 6vw, 3.6rem);
  font-weight: var(--font-bold);
  line-height: 0.95;
  letter-spacing: -0.07em;
  color: #ffffff;
  font-variant-numeric: tabular-nums;
`;

const AboutInfoFeatureName = styled.span`
  display: block;
  max-width: 15rem;
  color: #ffffff;
  font-size: 0.88rem;
  font-weight: var(--font-semi-bold);
  line-height: 1.35;
`;

const AboutInfoFeatureNote = styled.span`
  display: block;
  margin-top: 0.2rem;
  color: rgba(255, 255, 255, 0.72);
  font-size: 0.68rem;
  line-height: 1.3;
`;

const AboutInfoName = styled.span`
  font-size: 0.72rem;
  color: var(--text-color-light);
  display: block;
  font-weight: var(--font-medium);
  line-height: 1.35;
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
        <TiltWrapper
          tiltMaxAngleX={12}
          tiltMaxAngleY={12}
          perspective={1000}
          scale={1.02}
        >
          <AboutImg
            src={PERSONAL_INFO.aboutImage || '/assets/about.PNG'}
            alt="Denis Mwanzia"
          />
        </TiltWrapper>

        <AboutData>
          <AboutDescription>
            I am a full-stack developer and IT specialist with a Bachelor of
            Science in Information Technology (Second Class Upper Division),
            software engineering training through Power Learn Project, and
            hands-on experience across software, AI and network infrastructure.
            I have resolved more than 50 connectivity support cases and improved
            system uptime by 15%. I am also an active member of the Internet
            Society (ISOC).
          </AboutDescription>

          <AboutInfo aria-label="Selected career impact">
            <AboutInfoFeature>
              <AboutInfoFeatureTitle>50+</AboutInfoFeatureTitle>
              <div>
                <AboutInfoEyebrow><FaBriefcase /> Field support</AboutInfoEyebrow>
                <AboutInfoFeatureName>client connectivity cases resolved</AboutInfoFeatureName>
                <AboutInfoFeatureNote>Tabasamu Fiber Networks</AboutInfoFeatureNote>
              </div>
            </AboutInfoFeature>

            <AboutInfoBox>
              <AboutInfoBoxTop>
                <InfoIcon><FaAward /></InfoIcon>
                <AboutInfoTitle>15%</AboutInfoTitle>
              </AboutInfoBoxTop>
              <AboutInfoName>System uptime improvement</AboutInfoName>
            </AboutInfoBox>

            <AboutInfoBox>
              <AboutInfoBoxTop>
                <InfoIcon><FaGraduationCap /></InfoIcon>
                <AboutInfoTitle>9</AboutInfoTitle>
              </AboutInfoBoxTop>
              <AboutInfoName>Credentials & training</AboutInfoName>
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
