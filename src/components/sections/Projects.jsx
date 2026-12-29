import React, { useState, useMemo, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaTimes, FaArrowRight } from 'react-icons/fa';
import { PROJECTS_DATA, PROJECT_FILTERS } from '../../utils/constants';

const PortfolioSection = styled.section`
  padding: 2rem 0 4rem;

  @media screen and (min-width: 768px) {
    padding: 6rem 0 2rem;
  }
`;

const FilterContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;

  @media screen and (min-width: 480px) {
    gap: 0.75rem;
    margin-bottom: 2.5rem;
  }
`;

const FilterBtn = styled.button`
  background-color: transparent;
  color: var(--title-color);
  padding: 0.45rem 0.85rem;
  border-radius: 0.5rem;
  border: 1px solid var(--surface-outline);
  font-size: var(--small-font-size);
  font-weight: var(--font-medium);
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;

  @media screen and (min-width: 480px) {
    padding: 0.5rem 1rem;
  }

  &:hover,
  &.active {
    background-color: var(--first-color);
    color: #fff;
    border-color: var(--first-color);
  }
`;

const PortfolioContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  width: 100%;

  @media screen and (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media screen and (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
  }
`;

const PortfolioCard = styled(motion.div)`
  background-color: var(--container-color);
  border-radius: 0.75rem;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
  border: 1px solid var(--surface-outline);

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px var(--shadow-medium);
    border-color: var(--first-color);
  }
`;

const PortfolioImg = styled.img`
  width: 100%;
  height: 190px;
  object-fit: cover;
`;

const PortfolioContent = styled.div`
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const PortfolioTitle = styled.h3`
  font-size: var(--h3-font-size);
  margin-bottom: 0.5rem;
  color: var(--title-color);
`;

const PortfolioDescription = styled.p`
  font-size: var(--small-font-size);
  color: var(--text-color);
  margin-bottom: 1rem;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const PortfolioTechs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-bottom: 1rem;
  margin-top: auto;
`;

const TechTag = styled.span`
  font-size: var(--smaller-font-size);
  background-color: var(--first-color-lighter);
  color: var(--first-color-alt);
  padding: 0.15rem 0.5rem;
  border-radius: 0.25rem;
  font-weight: var(--font-medium);

  html[data-theme='dark'] & {
    background-color: hsl(var(--hue-color), 30%, 22%);
    color: var(--first-color);
  }
`;

const PortfolioFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

const DemoBtn = styled.button`
  background: none;
  border: none;
  color: var(--first-color);
  font-size: var(--small-font-size);
  font-weight: var(--font-medium);
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  cursor: pointer;

  &:hover {
    color: var(--first-color-alt);
  }
`;

const IconLink = styled.a`
  font-size: 1.1rem;
  color: var(--title-color);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: color 0.3s ease;

  &:hover {
    color: var(--first-color);
  }
`;

const ModalOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem;
  z-index: var(--z-modal);
`;

const ModalBox = styled(motion.div)`
  position: relative;
  background-color: var(--container-color);
  border: 1px solid var(--surface-outline);
  border-radius: 1rem;
  max-width: 650px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  padding: 1.25rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);

  @media screen and (min-width: 568px) {
    padding: 2rem;
  }
`;

const ModalCloseBtn = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  font-size: 1.5rem;
  color: var(--first-color);
  background: none;
  border: none;
  cursor: pointer;

  &:hover {
    color: var(--first-color-alt);
  }
`;

const ModalImg = styled.img`
  width: 100%;
  max-height: 250px;
  object-fit: cover;
  border-radius: 0.35rem;
  margin-bottom: 1rem;
`;

const ModalTitle = styled.h3`
  font-size: var(--h2-font-size);
  color: var(--title-color);
  margin-bottom: 0.5rem;
`;

const ModalText = styled.p`
  font-size: var(--normal-font-size);
  color: var(--text-color);
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const ModalActions = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <PortfolioSection id="projects" className="section">
      <div id="portfolio" />
      <h2 className="section__title">Projects</h2>
      <span className="section__subtitle">Most recent work & technical builds</span>

      <div className="container">
        <FilterContainer>
          {PROJECT_FILTERS.map((f) => (
            <FilterBtn
              key={f.id}
              className={activeFilter === f.id ? 'active' : ''}
              onClick={() => setActiveFilter(f.id)}
            >
              {f.label}
            </FilterBtn>
          ))}
        </FilterContainer>

        <PortfolioContainer>
          {filteredProjects.map((project) => (
            <PortfolioCard
              key={project.id}
              onClick={() => setSelectedProject(project)}
              layout
            >
              <PortfolioImg src={project.image} alt={project.title} />
              <PortfolioContent>
                <PortfolioTitle>{project.title}</PortfolioTitle>
                <PortfolioDescription>{project.description}</PortfolioDescription>

                <PortfolioTechs>
                  {project.technologies.slice(0, 4).map((tech) => (
                    <TechTag key={tech}>{tech}</TechTag>
                  ))}
                </PortfolioTechs>

                <PortfolioFooter>
                  <DemoBtn onClick={(e) => { e.stopPropagation(); setSelectedProject(project); }}>
                    Details <FaArrowRight />
                  </DemoBtn>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <IconLink
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      title="GitHub Repository"
                      aria-label={`${project.title} GitHub repository`}
                    >
                      <FaGithub />
                    </IconLink>
                    {project.live && (
                      <IconLink
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        title="Live Demo"
                        aria-label={`${project.title} live demo`}
                      >
                        <FaExternalLinkAlt style={{ fontSize: '0.9rem' }} />
                      </IconLink>
                    )}
                  </div>
                </PortfolioFooter>
              </PortfolioContent>
            </PortfolioCard>
          ))}
        </PortfolioContainer>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ModalOverlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <ModalBox
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <ModalCloseBtn
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <FaTimes />
              </ModalCloseBtn>
              <ModalImg src={selectedProject.image} alt={selectedProject.title} />
              <ModalTitle id="project-modal-title">{selectedProject.title}</ModalTitle>
              <ModalText>{selectedProject.description}</ModalText>

              <PortfolioTechs style={{ marginBottom: '1.5rem' }}>
                {selectedProject.technologies.map((tech) => (
                  <TechTag key={tech}>{tech}</TechTag>
                ))}
              </PortfolioTechs>

              <ModalActions>
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button--flex button--small"
                  >
                    Live Demo <FaExternalLinkAlt />
                  </a>
                )}
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button--flex button--small"
                  style={{ backgroundColor: 'var(--title-color)' }}
                >
                  GitHub <FaGithub />
                </a>
              </ModalActions>
            </ModalBox>
          </ModalOverlay>
        )}
      </AnimatePresence>
    </PortfolioSection>
  );
};

export default Projects;
