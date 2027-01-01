import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  FaLaptopCode,
  FaServer,
  FaNetworkWired,
  FaTools,
  FaAngleDown,
} from 'react-icons/fa';

const SkillsSection = styled.section`
  padding: 3.5rem 0 4.5rem;

  @media screen and (min-width: 768px) {
    padding: 7.5rem 0 3.5rem;
  }
`;

const SkillsContainer = styled.div`
  width: 100%;
  row-gap: 2rem;
  align-items: start;

  @media screen and (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
    column-gap: 2rem;
    row-gap: 2.5rem;
  }

  @media screen and (min-width: 968px) {
    column-gap: 3rem;
    row-gap: 3rem;
  }
`;

const SkillCategory = styled.div`
  min-width: 0;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--surface-outline);
`;

const SkillsHeader = styled.button`
  display: flex;
  align-items: center;
  width: 100%;
  border: 0;
  background: none;
  color: inherit;
  text-align: left;
  margin-bottom: 0.75rem;
  cursor: pointer;
  padding: 0.5rem 0;

  @media screen and (min-width: 480px) {
    margin-bottom: 1rem;
  }
`;

const SkillsIcon = styled.div`
  font-size: 1.75rem;
  color: var(--first-color);
  margin-right: var(--mb-0-75);
  display: flex;
  align-items: center;
  flex-shrink: 0;

  @media screen and (min-width: 480px) {
    font-size: 2rem;
  }
`;

const SkillsTitle = styled.h3`
  font-size: clamp(1rem, 2vw + 0.3rem, var(--h3-font-size));
  font-weight: var(--font-semi-bold);
  color: var(--title-color);
  line-height: 1.35;
`;

const SkillsSubtitle = styled.span`
  display: block;
  font-size: var(--small-font-size);
  color: var(--text-color-light);
  line-height: 1.45;
`;

const SkillsArrow = styled(FaAngleDown)`
  font-size: 1.5rem;
  color: var(--first-color);
  margin-left: auto;
  flex-shrink: 0;
  transition: transform 0.4s ease;

  &.open {
    transform: rotate(-180deg);
  }
`;

const SkillsList = styled(motion.div)`
  row-gap: 1.25rem;
  padding-left: 0;
  margin: 0.75rem 0 0;
  overflow: hidden;

  @media screen and (min-width: 480px) {
    row-gap: 1.5rem;
  }
`;

const SkillsData = styled(motion.div)``;

const SkillsTitles = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--mb-0-5);
`;

const SkillsName = styled.h3`
  font-size: var(--normal-font-size);
  font-weight: var(--font-medium);
  color: var(--title-color);
  line-height: 1.4;
`;

const SkillsNumber = styled.span`
  font-size: var(--small-font-size);
  color: var(--text-color);
`;

const SkillsBar = styled.div`
  height: 5px;
  border-radius: 0.25rem;
  background-color: var(--first-color-lighter);
  overflow: hidden;
`;

const SkillsPercentage = styled(motion.div)`
  height: 100%;
  border-radius: 0.25rem;
  background-color: var(--first-color);
`;

const skillGroups = [
  {
    key: 'frontend',
    title: 'Frontend Developer',
    subtitle: 'User interfaces & web experiences',
    icon: FaLaptopCode,
    skills: [
      { name: 'HTML & CSS', percentage: '90%' },
      { name: 'JavaScript (ES6+)', percentage: '85%' },
      { name: 'React.js', percentage: '80%' },
      { name: 'Tailwind CSS & Bootstrap', percentage: '85%' },
    ],
  },
  {
    key: 'backend',
    title: 'Backend Developer',
    subtitle: 'APIs, data & application logic',
    icon: FaServer,
    skills: [
      { name: 'Django / Python', percentage: '80%' },
      { name: 'Node.js & Express', percentage: '75%' },
      { name: 'SQL: MySQL & Oracle', percentage: '80%' },
      { name: 'MongoDB', percentage: '75%' },
      { name: 'RESTful APIs', percentage: '85%' },
    ],
  },
  {
    key: 'networking',
    title: 'Networking & IT Specialist',
    subtitle: 'Hardware & infrastructure',
    icon: FaNetworkWired,
    skills: [
      { name: 'FTTH Fiber Installation & Maintenance', percentage: '90%' },
      { name: 'LAN/WAN Infrastructure & Routing', percentage: '85%' },
      { name: 'Network Fault Troubleshooting', percentage: '90%' },
      { name: 'Cybersecurity Awareness', percentage: '75%' },
    ],
  },
  {
    key: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Development & operations',
    icon: FaTools,
    skills: [
      { name: 'Git & GitHub', percentage: '90%' },
      { name: 'Docker & Virtualization', percentage: '70%' },
      { name: 'Bash & PowerShell Scripting', percentage: '80%' },
      { name: 'Cloud Infrastructure Fundamentals', percentage: '65%' },
    ],
  },
];

const Skills = () => {
  const prefersReducedMotion = useReducedMotion();
  const [openCategories, setOpenCategories] = useState({
    frontend: false,
    backend: false,
    networking: false,
    tools: false,
  });

  const toggleCategory = (key) => {
    setOpenCategories((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <SkillsSection id="skills" className="section">
      <h2 className="section__title">Skills</h2>
      <span className="section__subtitle">My technical level</span>

      <SkillsContainer className="container grid">
        {skillGroups.map((group) => {
          const IconComp = group.icon;
          const isOpen = openCategories[group.key];

          return (
            <SkillCategory key={group.key}>
              <SkillsHeader
                type="button"
                onClick={() => toggleCategory(group.key)}
                aria-expanded={isOpen}
                aria-controls={isOpen ? `skills-${group.key}` : undefined}
                id={`skills-toggle-${group.key}`}
              >
                <SkillsIcon>
                  <IconComp />
                </SkillsIcon>
                <div>
                  <SkillsTitle>{group.title}</SkillsTitle>
                  <SkillsSubtitle>{group.subtitle}</SkillsSubtitle>
                </div>
                <SkillsArrow className={isOpen ? 'open' : ''} />
              </SkillsHeader>

              <AnimatePresence>
                {isOpen && (
                  <SkillsList
                    id={`skills-${group.key}`}
                    role="region"
                    aria-labelledby={`skills-toggle-${group.key}`}
                    initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
                    className="grid"
                  >
                    {group.skills.map((skill, index) => (
                      <SkillsData
                        key={skill.name}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.22,
                          delay: prefersReducedMotion ? 0 : index * 0.07,
                        }}
                      >
                        <SkillsTitles>
                          <SkillsName>{skill.name}</SkillsName>
                          <SkillsNumber>{skill.percentage}</SkillsNumber>
                        </SkillsTitles>
                        <SkillsBar
                          role="progressbar"
                          aria-label={`${skill.name} proficiency`}
                          aria-valuenow={Number.parseInt(skill.percentage, 10)}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <SkillsPercentage
                            initial={prefersReducedMotion ? false : { width: 0 }}
                            animate={{ width: skill.percentage }}
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.75,
                              delay: prefersReducedMotion ? 0 : 0.1 + index * 0.07,
                              ease: 'easeOut',
                            }}
                          />
                        </SkillsBar>
                      </SkillsData>
                    ))}
                  </SkillsList>
                )}
              </AnimatePresence>
            </SkillCategory>
          );
        })}
      </SkillsContainer>
    </SkillsSection>
  );
};

export default Skills;
