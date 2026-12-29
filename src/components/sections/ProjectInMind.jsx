import React from 'react';
import styled from 'styled-components';
import { FaPaperPlane } from 'react-icons/fa';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';

const ProjectSection = styled.section`
  padding: 3rem 0;

  @media screen and (min-width: 768px) {
    padding: 5rem 0;
  }
`;

const ProjectBg = styled.div`
  background: var(--accent-gradient, linear-gradient(140deg, var(--first-color) 0%, var(--first-color-alt) 100%));
  padding: 2.25rem 1.25rem;
  border-radius: 1.25rem;
  box-shadow: 0 15px 35px rgba(74, 108, 247, 0.25);
  position: relative;
  overflow: hidden;

  @media screen and (min-width: 768px) {
    padding: 3.5rem 3rem;
  }
`;

const ProjectContainer = styled.div`
  text-align: center;
  position: relative;
  z-index: 1;

  @media screen and (min-width: 768px) {
    display: grid;
    grid-template-columns: 1fr max-content;
    column-gap: 3rem;
    align-items: center;
    text-align: initial;
  }
`;

const ProjectData = styled.div`
  width: 100%;
`;

const ProjectTitle = styled.h2`
  font-size: clamp(1.35rem, 3.5vw + 0.3rem, var(--h1-font-size));
  margin-bottom: var(--mb-0-75);
  color: #ffffff;
  font-weight: var(--font-bold);
`;

const ProjectDescription = styled.p`
  margin-bottom: var(--mb-1-5);
  color: rgba(255, 255, 255, 0.92);
  line-height: 1.6;
  font-size: var(--normal-font-size);
  max-width: 520px;
  margin-left: auto;
  margin-right: auto;

  @media screen and (min-width: 768px) {
    margin-left: 0;
    margin-right: 0;
  }
`;

const ProjectImg = styled.img`
  width: 100%;
  max-width: 200px;
  height: auto;
  justify-self: center;
  margin: 1.5rem auto 0;
  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.2));

  @media screen and (min-width: 768px) {
    max-width: 260px;
    margin: 0;
  }
`;

const ProjectInMind = () => {
  const scrollTo = useSmoothScroll();

  const handleContactClick = (e) => {
    e.preventDefault();
    scrollTo('contact');
  };

  return (
    <ProjectSection className="section">
      <div className="container">
        <ProjectBg>
          <ProjectContainer>
            <ProjectData>
              <ProjectTitle>Have a New Project in Mind?</ProjectTitle>
              <ProjectDescription>
                Reach out today to turn your ideas into performant, accessible, and production-ready applications.
              </ProjectDescription>
              <a
                href="#contact"
                className="button button--flex button--white"
                onClick={handleContactClick}
              >
                Start a Conversation <FaPaperPlane className="button__icon" />
              </a>
            </ProjectData>

            <ProjectImg src="/assets/project.png" alt="Project in mind illustration" />
          </ProjectContainer>
        </ProjectBg>
      </div>
    </ProjectSection>
  );
};

export default ProjectInMind;
