import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaLaptopCode,
  FaServer,
  FaNetworkWired,
  FaTools,
  FaAngleDown,
} from 'react-icons/fa';

const SkillsSection = styled.section`
  padding: 2rem 0 4rem;

  @media screen and (min-width: 768px) {
    padding: 6rem 0 2rem;
  }
`;

const SkillsContainer = styled.div`
  width: 100%;
  row-gap: 0;

  @media screen and (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
    column-gap: 2rem;
  }

  @media screen and (min-width: 968px) {
    column-gap: 3rem;
  }
`;

const SkillsHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.75rem;
  cursor: pointer;
  padding: 0.5rem 0;

  @media screen and (min-width: 480px) {
    margin-bottom: 2.25rem;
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
`;

const SkillsSubtitle = styled.span`
  font-size: var(--small-font-size);
  color: var(--text-color-light);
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
  padding-left: 1.25rem;
  margin-bottom: 2rem;
  overflow: hidden;

  @media screen and (min-width: 480px) {
    padding-left: 2.5rem;
    row-gap: 1.5rem;
    margin-bottom: 2.5rem;
  }
`;

const SkillsData = styled.div``;

const SkillsTitles = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--mb-0-5);
`;

const SkillsName = styled.h3`
  font-size: var(--normal-font-size);
  font-weight: var(--font-medium);
  color: var(--title-color);
`;

const SkillsNumber = styled.span`
  font-size: var(--small-font-size);
  color: var(--text-color);
`;

const SkillsBar = styled.div`
  height: 5px;
  border-radius: 0.25rem;
  background-color: var(--first-color-lighter);
`;

const SkillsPercentage = styled.div`
  height: 100%;
  border-radius: 0.25rem;
  background-color: var(--first-color);
  width: ${(p) => p.$width || '0%'};
  transition: width 1s ease-in-out;
`;

const Skills = () => {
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

  const skillGroups = [
    {
      key: 'frontend',
      title: 'Frontend Developer',
      subtitle: 'More than 2 years experience',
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
      subtitle: 'More than 2 years experience',
      icon: FaServer,
      skills: [
        { name: 'Django / Python', percentage: '80%' },
        { name: 'Node.js & Express', percentage: '75%' },
        { name: 'MySQL & MongoDB', percentage: '80%' },
        { name: 'RESTful APIs', percentage: '85%' },
      ],
    },
    {
      key: 'networking',
      title: 'Networking & IT Specialist',
      subtitle: 'Hardware & Infrastructure',
      icon: FaNetworkWired,
      skills: [
        { name: 'Network Installation & Fiber Splicing', percentage: '90%' },
        { name: 'MikroTik Routing & VPN', percentage: '85%' },
        { name: 'Linux & Windows Server Admin', percentage: '80%' },
        { name: 'Cybersecurity Fundamentals', percentage: '75%' },
      ],
    },
    {
      key: 'tools',
      title: 'Tools & Technologies',
      subtitle: 'DevOps & Utilities',
      icon: FaTools,
      skills: [
        { name: 'Git & GitHub', percentage: '90%' },
        { name: 'Docker & Virtualization', percentage: '70%' },
        { name: 'Bash & PowerShell Scripting', percentage: '80%' },
        { name: 'AWS Cloud Services', percentage: '65%' },
      ],
    },
  ];

  return (
    <SkillsSection id="skills" className="section">
      <h2 className="section__title">Skills</h2>
      <span className="section__subtitle">My technical level</span>

      <SkillsContainer className="container grid">
        {skillGroups.map((group) => {
          const IconComp = group.icon;
          const isOpen = openCategories[group.key];

          return (
            <div key={group.key}>
              <SkillsHeader onClick={() => toggleCategory(group.key)}>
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
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="grid"
                  >
                    {group.skills.map((skill) => (
                      <SkillsData key={skill.name}>
                        <SkillsTitles>
                          <SkillsName>{skill.name}</SkillsName>
                          <SkillsNumber>{skill.percentage}</SkillsNumber>
                        </SkillsTitles>
                        <SkillsBar>
                          <SkillsPercentage $width={skill.percentage} />
                        </SkillsBar>
                      </SkillsData>
                    ))}
                  </SkillsList>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </SkillsContainer>
    </SkillsSection>
  );
};

export default Skills;
