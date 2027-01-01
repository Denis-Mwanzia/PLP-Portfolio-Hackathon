import React, { useState } from 'react';
import styled from 'styled-components';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { PROJECTS_DATA } from '../../utils/constants';

const PortfolioSection = styled.section`
  padding: 3.5rem 0 4.5rem;

  @media screen and (min-width: 768px) {
    padding: 7.5rem 0 3.5rem;
  }
`;

const PortfolioContainer = styled.div`
  max-width: 700px;
  margin: 0 auto;
  position: relative;

  @media screen and (min-width: 1024px) {
    max-width: 900px;
  }
`;

const Slide = styled(motion.article)`
  display: grid;
  gap: 1.5rem;
  touch-action: pan-y;

  @media screen and (min-width: 568px) {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    align-items: center;
  }
`;

const ProjectImage = styled.img`
  width: 265px;
  max-width: 100%;
  border: 1px solid var(--surface-outline);
  border-radius: 0.85rem;
  background: var(--container-color);
  box-shadow: 0 16px 36px var(--shadow-light);
  justify-self: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  ${Slide}:hover & {
    transform: translateY(-3px);
    box-shadow: var(--shadow-glow);
  }

  @media screen and (min-width: 568px) {
    width: 100%;
  }
`;

const ProjectData = styled.div``;

const ProjectIndex = styled.span`
  display: inline-block;
  margin-bottom: var(--mb-0-75);
  color: var(--first-color);
  font-size: var(--small-font-size);
  font-weight: var(--font-medium);
  letter-spacing: 0.08em;
`;

const ProjectTitle = styled.h3`
  font-size: var(--h3-font-size);
  margin-bottom: var(--mb-0-75);
`;

const ProjectResult = styled.p`
  display: grid;
  gap: 0.2rem;
  margin: 0 0 var(--mb-1);
  padding: 0.75rem 0.9rem;
  border-left: 3px solid var(--first-color);
  border-radius: 0 0.5rem 0.5rem 0;
  background: var(--container-color);
  color: var(--title-color);
  font-size: var(--small-font-size);
  line-height: 1.45;

  span {
    color: var(--first-color);
    font-size: var(--smaller-font-size);
    font-weight: var(--font-semi-bold);
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
`;

const ProjectDescription = styled.p`
  margin-bottom: var(--mb-1-5);
  line-height: 1.6;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: var(--mb-1);
`;

const PortfolioFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

const IconLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  color: var(--title-color);

  &:hover { color: var(--first-color); }
`;

const Controls = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
`;

const ArrowButton = styled.button`
  width: 42px;
  height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: var(--container-color);
  color: var(--first-color);
  box-shadow: 0 4px 12px var(--shadow-medium);
  cursor: pointer;

  &:hover { background: var(--first-color); color: #fff; }
`;

const ProjectDots = styled.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;
`;

const Dot = styled.button`
  width: ${(p) => p.$active ? '0.75rem' : '0.5rem'};
  height: ${(p) => p.$active ? '0.75rem' : '0.5rem'};
  border: none;
  border-radius: 50%;
  background: ${(p) => p.$active ? 'var(--first-color)' : 'var(--text-color-light)'};
  cursor: pointer;
  transition: 0.3s;
`;

const slideVariants = {
  enter: (direction) => ({ opacity: 0, x: direction * 36 }),
  center: { opacity: 1, x: 0 },
  exit: (direction) => ({ opacity: 0, x: direction * -36 }),
};

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReducedMotion = useReducedMotion();
  const project = PROJECTS_DATA[activeIndex];

  const goToProject = (nextIndex, directionHint) => {
    if (nextIndex === activeIndex) return;
    const forwardDistance = (nextIndex - activeIndex + PROJECTS_DATA.length) % PROJECTS_DATA.length;
    const backwardDistance = (activeIndex - nextIndex + PROJECTS_DATA.length) % PROJECTS_DATA.length;
    setDirection(directionHint || (forwardDistance <= backwardDistance ? 1 : -1));
    setActiveIndex(nextIndex);
  };

  const showPrevious = () => {
    goToProject((activeIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length, -1);
  };

  const showNext = () => {
    goToProject((activeIndex + 1) % PROJECTS_DATA.length, 1);
  };

  const handleDragEnd = (_, info) => {
    if (Math.abs(info.offset.x) < 60 && Math.abs(info.velocity.x) < 500) return;
    if (info.offset.x < 0 || info.velocity.x < -500) showNext();
    else showPrevious();
  };

  return (
    <PortfolioSection id="projects" className="section">
      <h2 className="section__title">Portfolio</h2>
      <span className="section__subtitle">Most recent work</span>

      <PortfolioContainer className="container">
        <AnimatePresence mode="wait">
          <Slide
            key={project.id}
            custom={direction}
            variants={slideVariants}
            initial={prefersReducedMotion ? false : 'enter'}
            animate="center"
            exit={prefersReducedMotion ? undefined : 'exit'}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: 'easeOut' }}
            drag={prefersReducedMotion ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            dragMomentum={false}
            onDragEnd={handleDragEnd}
            aria-label={`Project ${activeIndex + 1} of ${PROJECTS_DATA.length}: ${project.title}`}
          >
            <ProjectImage src={project.image} alt={project.title} />

            <ProjectData>
              <ProjectIndex>
                {String(activeIndex + 1).padStart(2, '0')} / {String(PROJECTS_DATA.length).padStart(2, '0')}
              </ProjectIndex>
              <ProjectTitle>{project.title}</ProjectTitle>
              <ProjectResult>
                <span>Outcome</span>
                {project.result}
              </ProjectResult>
              <ProjectDescription>{project.description}</ProjectDescription>

              <Actions>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button--small button--flex"
                  >
                    Demo <FaExternalLinkAlt className="button__icon" />
                  </a>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button--small button--flex button--ghost"
                >
                  GitHub <FaGithub className="button__icon" />
                </a>
              </Actions>

              <PortfolioFooter>
                <ProjectDots aria-label="Portfolio slides">
                  {PROJECTS_DATA.map((item, index) => (
                    <Dot
                      key={item.id}
                      type="button"
                      $active={index === activeIndex}
                      onClick={() => goToProject(index)}
                      aria-label={`Show ${item.title}`}
                      aria-current={index === activeIndex ? 'true' : undefined}
                    />
                  ))}
                </ProjectDots>
                <div>
                  <IconLink href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub repository">
                    <FaGithub />
                  </IconLink>
                </div>
              </PortfolioFooter>
            </ProjectData>
          </Slide>
        </AnimatePresence>

        <Controls>
          <ArrowButton type="button" onClick={showPrevious} aria-label="Previous project">
            <FaArrowLeft />
          </ArrowButton>
          <ArrowButton type="button" onClick={showNext} aria-label="Next project">
            <FaArrowRight />
          </ArrowButton>
        </Controls>
      </PortfolioContainer>
    </PortfolioSection>
  );
};

export default Projects;
