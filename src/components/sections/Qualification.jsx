import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaGraduationCap,
  FaBriefcase,
  FaCertificate,
  FaCalendarAlt,
} from 'react-icons/fa';
import CertificationsShowcase from './CertificationsShowcase';

const QualificationSection = styled.section`
  padding: 2rem 0 4rem;
  @media screen and (min-width: 768px) { padding: 6rem 0 2rem; }
`;

const QualificationTabs = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.35rem;
  margin-bottom: var(--mb-2-5);
  flex-wrap: wrap;
  background: var(--container-color);
  border: 1px solid var(--surface-outline);
  padding: 0.35rem;
  border-radius: 0.75rem;
  width: 100%;
  max-width: fit-content;
  margin-left: auto;
  margin-right: auto;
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
`;

const QualificationData = styled.div`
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

const QualificationRounder = styled.span`
  display: inline-block;
  width: 13px; height: 13px;
  background-color: var(--first-color);
  border-radius: 50%;
`;

const QualificationLine = styled.span`
  display: block;
  width: 1px; height: 100%;
  background-color: var(--first-color);
  transform: translate(6px, -7px);
`;

const tabVariants = {
  hidden: { opacity: 0, y: 10 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.3, ease: 'easeOut' } },
  exit:   { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

const Qualification = () => {
  const [activeTab, setActiveTab] = useState('education');

  const educationData = [
    { title: 'BSc in Information Technology', subtitle: 'Kabarak University',          date: '2017 - 2023'  },
    { title: 'Full-Stack Development (MERN)',  subtitle: 'Power Learn Project Academy', date: '2025 - Present' },
  ];

  const workData = [
    { title: 'Network Technician',                subtitle: 'Tabasamu Fiber Networks Limited', date: '2023'          },
    { title: 'Freelance Developer & IT Consultant', subtitle: 'Self-Employed',                 date: '2023 - Present' },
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
          {activeTab !== 'certifications' ? (
            <motion.div
              key={activeTab}
              variants={tabVariants}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              <QualificationSections>
                <div>
                  {currentItems.map((item, index) => {
                    const isEven = index % 2 === 0;
                    return (
                      <QualificationData key={item.title}>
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
                              <QualificationRounder />
                              {index !== currentItems.length - 1 && <QualificationLine />}
                            </div>
                            <div />
                          </>
                        ) : (
                          <>
                            <div />
                            <div>
                              <QualificationRounder />
                              {index !== currentItems.length - 1 && <QualificationLine />}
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
          ) : (
            <motion.div
              key="certifications"
              variants={tabVariants}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              <CertificationsShowcase />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </QualificationSection>
  );
};

export default Qualification;
