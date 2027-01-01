import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaLaptopCode,
  FaServer,
  FaNetworkWired,
  FaArrowRight,
  FaCheckCircle,
  FaTimes,
} from 'react-icons/fa';

const ServicesSection = styled.section`
  padding: 3.5rem 0 4.5rem;

  @media screen and (min-width: 768px) {
    padding: 7.5rem 0 3.5rem;
  }
`;

const ServicesContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  width: 100%;

  @media screen and (min-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media screen and (min-width: 968px) {
    grid-template-columns: repeat(3, 1fr);
    column-gap: 2rem;
  }
`;

const ServicesContent = styled.div`
  position: relative;
  overflow: hidden;
  background: linear-gradient(145deg, var(--container-color) 25%, var(--surface-card-hover) 150%);
  border: 1px solid var(--surface-outline);
  padding: 2rem 1.25rem 1.5rem;
  border-radius: 1rem;
  box-shadow: 0 10px 26px var(--shadow-light);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 1.5rem;
    right: 1.5rem;
    height: 3px;
    border-radius: 0 0 999px 999px;
    background: var(--accent-gradient);
    opacity: 0.55;
    transform: scaleX(0.45);
    transform-origin: left;
    transition: opacity 0.3s ease, transform 0.3s ease;
  }

  @media screen and (min-width: 480px) {
    padding: 2.25rem 1.5rem 1.5rem;
  }

  &:hover {
    box-shadow: var(--shadow-glow);
    border-color: var(--first-color);
    transform: translateY(-5px);
  }

  &:hover::before {
    opacity: 1;
    transform: scaleX(1);
  }
`;

const ServicesIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  border-radius: 0.75rem;
  background: linear-gradient(145deg, var(--badge-bg), var(--container-color));
  border: 1px solid var(--surface-outline);
  font-size: 1.65rem;
  color: var(--first-color);
  margin-bottom: var(--mb-1-5);
  transition: all 0.3s ease;

  ${ServicesContent}:hover & {
    background: var(--first-color);
    color: #ffffff;
  }
`;

const ServicesTitle = styled.h3`
  font-size: clamp(1.05rem, 2.5vw + 0.2rem, var(--h3-font-size));
  margin-bottom: var(--mb-1);
  font-weight: var(--font-semi-bold);
  color: var(--title-color);
`;

const ServicesButton = styled.button`
  color: var(--first-color);
  font-size: var(--small-font-size);
  font-weight: var(--font-medium);
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  cursor: pointer;
  margin-top: 1rem;
  background: none;
  border: none;
  padding: 0;
  width: fit-content;
  transition: color 0.3s ease;

  &:hover {
    color: var(--first-color-alt);

    svg {
      transform: translateX(4px);
    }
  }

  svg {
    transition: transform 0.3s ease;
  }
`;

const ServicesModal = styled(motion.div)`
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

const ServicesModalContent = styled(motion.div)`
  position: relative;
  background-color: var(--container-color);
  padding: 1.5rem;
  border-radius: 1rem;
  border: 1px solid var(--surface-outline);
  max-width: 520px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);

  @media screen and (min-width: 568px) {
    padding: 2.25rem;
  }
`;

const ServicesModalTitle = styled.h4`
  font-size: var(--h2-font-size);
  font-weight: var(--font-semi-bold);
  color: var(--title-color);
  margin-bottom: var(--mb-1-5);
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ServicesModalClose = styled.button`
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

const ServicesModalList = styled.ul`
  row-gap: 1rem;
  display: grid;
`;

const ServicesModalService = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: var(--normal-font-size);
  color: var(--text-color);
  line-height: 1.6;

  svg {
    color: var(--first-color);
    font-size: 1.1rem;
    flex-shrink: 0;
    margin-top: 0.2rem;
  }
`;

const Services = () => {
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeModal]);

  const servicesData = [
    {
      id: 1,
      title: 'Frontend Engineering',
      icon: FaLaptopCode,
      points: [
        'I develop modern, responsive user interfaces using React, JavaScript (ES6+) and HTML/CSS.',
        'I craft intuitive UX interactions and smooth visual animations.',
        'I implement accessible (a11y) components following Web standards.',
        'I optimize frontend load speeds and Core Web Vitals.',
      ],
    },
    {
      id: 2,
      title: 'Backend & APIs',
      icon: FaServer,
      points: [
        'I design and build RESTful API services with Node.js, Express and Django.',
        'I construct structured relational (MySQL) and NoSQL (MongoDB) databases.',
        'I handle user authentication, authorization and secure data pipelines.',
        'I integrate third-party APIs and cloud backend services.',
      ],
    },
    {
      id: 3,
      title: 'Networking & IT Solutions',
      icon: FaNetworkWired,
      points: [
        'I configure enterprise MikroTik routing, firewall rules and VPN tunnels.',
        'I perform FTTH fiber optical installation, testing and splicing.',
        'I manage Linux and Windows server environments for enterprise support.',
        'I provide cybersecurity assessment and IT infrastructure consulting.',
      ],
    },
  ];

  return (
    <ServicesSection id="services" className="section">
      <h2 className="section__title">Services</h2>
      <span className="section__subtitle">Professional solutions & technical capabilities</span>

      <ServicesContainer className="container grid">
        {servicesData.map((service) => {
          const IconComp = service.icon;
          return (
            <ServicesContent key={service.id}>
              <div>
                <ServicesIcon>
                  <IconComp />
                </ServicesIcon>
                <ServicesTitle>{service.title}</ServicesTitle>
              </div>

              <ServicesButton type="button" onClick={() => setActiveModal(service)}>
                View More Details <FaArrowRight />
              </ServicesButton>
            </ServicesContent>
          );
        })}
      </ServicesContainer>

      <AnimatePresence>
        {activeModal && (
          <ServicesModal
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <ServicesModalContent
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <ServicesModalTitle id="service-modal-title">{activeModal.title}</ServicesModalTitle>
              <ServicesModalClose
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close service details"
              >
                <FaTimes />
              </ServicesModalClose>

              <ServicesModalList>
                {activeModal.points.map((point, index) => (
                  <ServicesModalService key={index}>
                    <FaCheckCircle />
                    <span>{point}</span>
                  </ServicesModalService>
                ))}
              </ServicesModalList>
            </ServicesModalContent>
          </ServicesModal>
        )}
      </AnimatePresence>
    </ServicesSection>
  );
};

export default Services;
