import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  FaGraduationCap,
  FaBriefcase,
  FaCertificate,
  FaCalendarAlt,
} from 'react-icons/fa';
import CertificationsShowcase from './CertificationsShowcase';

const QualificationSection = styled.section`
  padding: 3.5rem 0 4.5rem;
  @media screen and (min-width: 768px) { padding: 7.5rem 0 3.5rem; }
`;

const QualificationTabs = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.35rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  background: var(--container-color);
  border: 1px solid var(--surface-outline);
  padding: 0.35rem;
  border-radius: 0.75rem;
  width: 100%;
  max-width: fit-content;
  margin-left: auto;
  margin-right: auto;

  @media screen and (min-width: 768px) {
    margin-bottom: 2.5rem;
  }
`;

const QualificationButton = styled.button`
  font-size: var(--small-font-size);
  font-weight: var(--font-medium);
  cursor: pointer;
  background: none;
  border: none;
  color: var(--title-color);
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: all 0.3s ease;
  padding: 0.55rem 0.85rem;
  border-radius: 0.5rem;
  white-space: nowrap;

  @media screen and (min-width: 480px) {
    padding: 0.6rem 1.25rem;
    gap: 0.5rem;
  }

  &:hover,
  &.active {
    color: #ffffff;
    background: var(--first-color);
    box-shadow: var(--shadow-glow);
  }
`;

const QualificationSections = styled.div`
  width: 100%;
  max-width: 540px;
  margin: 0 auto;
  padding: 0.5rem 0;
  position: relative;
`;

const QualificationData = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr max-content 1fr;
  column-gap: 0.75rem;

  @media screen and (min-width: 480px) {
    column-gap: 1.5rem;
  }
`;

const QualificationTitle = styled.h3`
  font-size: var(--normal-font-size);
  font-weight: var(--font-medium);
  color: var(--title-color);
`;

const QualificationSubtitle = styled.span`
  display: inline-block;
  font-size: var(--small-font-size);
  margin-bottom: var(--mb-1);
  color: var(--text-color);
`;

const QualificationCalendar = styled.div`
  font-size: var(--smaller-font-size);
  color: var(--text-color-light);
  display: flex;
  align-items: center;
  gap: 0.35rem;
`;

const QualificationRounder = styled(motion.span)`
  display: inline-block;
  width: 13px; height: 13px;
  background-color: var(--first-color);
  border-radius: 50%;
`;

const QualificationLine = styled(motion.span)`
  display: block;
  width: 1px; height: 100%;
  background-color: var(--first-color);
  margin-left: 6px;
  margin-top: -7px;
  transform-origin: top;
`;

const tabVariants = {
  hidden: { opacity: 0, y: 10 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.3, ease: 'easeOut' } },
  exit:   { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

const reducedTabVariants = {
  hidden: { opacity: 1, y: 0 },
  show: { opacity: 1, y: 0 },
  exit: { opacity: 1, y: 0 },
};

const Qualification = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState('education');
  const activeTabVariants = prefersReducedMotion ? reducedTabVariants : tabVariants;

  const educationData = [
    {
      title: 'BSc in Information Technology',
      subtitle: 'Kabarak University · Second Class Upper Division',
      date: 'May 2018 - Dec 2023',
    },
    {
      title: 'Software Engineering (Full-Stack MERN)',
      subtitle: 'Power Learn Project Academy',
      date: 'Mar 2025 - Jul 2025',
    },
  ];

  const workData = [
    {
      title: 'Network Technician Intern',
      subtitle: 'Tabasamu Fiber Networks Ltd',
      date: 'May 2023 - Aug 2023',
    },
    {
      title: 'Freelance Network & Fiber Technician',
      subtitle: 'Self-employed',
      date: 'Sep 2023 - Present',
    },
  ];

  const currentItems = activeTab === 'education' ? educationData : workData;

  return (
    <QualificationSection id="qualification" className="section">
      <h2 className="section__title">Qualification</h2>
      <span className="section__subtitle">My personal journey</span>

      <div className="container">
        <QualificationTabs>
          <QualificationButton
            className={activeTab === 'education' ? 'active' : ''}
            onClick={() => setActiveTab('education')}
          >
            <FaGraduationCap /> Education
          </QualificationButton>

          <QualificationButton
            className={activeTab === 'work' ? 'active' : ''}
            onClick={() => setActiveTab('work')}
          >
            <FaBriefcase /> Work
          </QualificationButton>

          <QualificationButton
            className={activeTab === 'certifications' ? 'active' : ''}
            onClick={() => setActiveTab('certifications')}
          >
            <FaCertificate /> Certifications
          </QualificationButton>

        </QualificationTabs>

        <AnimatePresence mode="wait">
          {activeTab === 'certifications' ? (
            <motion.div
              key="certifications"
              variants={activeTabVariants}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              <CertificationsShowcase />
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              variants={activeTabVariants}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              <QualificationSections>
                <div>
                  {currentItems.map((item, index) => {
                    const isEven = index % 2 === 0;
                    return (
                      <QualificationData
                        key={item.title}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.35, delay: prefersReducedMotion ? 0 : index * 0.08 }}
                      >
                        {isEven ? (
                          <>
                            <div>
                              <QualificationTitle>{item.title}</QualificationTitle>
                              <QualificationSubtitle>{item.subtitle}</QualificationSubtitle>
                              <QualificationCalendar>
                                <FaCalendarAlt /> {item.date}
                              </QualificationCalendar>
                            </div>
                            <div>
                              <QualificationRounder
                                initial={prefersReducedMotion ? false : { scale: 0.65, opacity: 0.6 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true, amount: 0.8 }}
                                transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
                              />
                              {index !== currentItems.length - 1 && (
                                <QualificationLine
                                  initial={prefersReducedMotion ? false : { scaleY: 0 }}
                                  whileInView={{ scaleY: 1 }}
                                  viewport={{ once: true, amount: 0.8 }}
                                  transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: 'easeOut' }}
                                />
                              )}
                            </div>
                            <div />
                          </>
                        ) : (
                          <>
                            <div />
                            <div>
                              <QualificationRounder
                                initial={prefersReducedMotion ? false : { scale: 0.65, opacity: 0.6 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true, amount: 0.8 }}
                                transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
                              />
                              {index !== currentItems.length - 1 && (
                                <QualificationLine
                                  initial={prefersReducedMotion ? false : { scaleY: 0 }}
                                  whileInView={{ scaleY: 1 }}
                                  viewport={{ once: true, amount: 0.8 }}
                                  transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: 'easeOut' }}
                                />
                              )}
                            </div>
                            <div>
                              <QualificationTitle>{item.title}</QualificationTitle>
                              <QualificationSubtitle>{item.subtitle}</QualificationSubtitle>
                              <QualificationCalendar>
                                <FaCalendarAlt /> {item.date}
                              </QualificationCalendar>
                            </div>
                          </>
                        )}
                      </QualificationData>
                    );
                  })}
                </div>
              </QualificationSections>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </QualificationSection>
  );
};

export default Qualification;
