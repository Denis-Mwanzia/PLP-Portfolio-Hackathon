import React, { useState, useEffect } from 'react';
import styled, { css } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaCertificate,
  FaAward,
  FaMedal,
  FaGraduationCap,
  FaShieldAlt,
  FaCode,
  FaCloud,
  FaDatabase,
  FaRobot,
  FaMagic,
  FaEye,
  FaExternalLinkAlt,
  FaDownload,
  FaCalendarAlt,
  FaCopy,
  FaCheck,
  FaTimes,
  FaFilePdf,
  FaBuilding,
} from 'react-icons/fa';

// Certificate and training details aligned with the current resume.
export const CERTIFICATES_DATA = [
  {
    id: 'mern-fullstack',
    title: 'Software Engineering (Full-Stack MERN)',
    issuer: 'Power Learn Project Academy',
    issuerType: 'Software Engineering Academy',
    category: 'dev',
    categoryLabel: 'Full-Stack Dev',
    date: 'Mar - Jul 2025',
    credentialId: 'PLP-MERN-2025-DM',
    skills: ['MERN Stack', 'Full-Stack Development'],
    file: 'denis Full-Stack Development MERN Stack certificate.pdf',
    pdfUrl: '/assets/certificates/denis%20Full-Stack%20Development%20MERN%20Stack%20certificate.pdf',
    description: 'Software engineering training focused on full-stack MERN development.',
    icon: FaCode,
    theme: {
      accent: '#10b981',
      gradient: 'linear-gradient(135deg, #059669 0%, #06b6d4 100%)',
      glow: 'rgba(6, 182, 212, 0.3)',
      badgeBg: 'rgba(16, 185, 129, 0.15)',
      badgeBorder: 'rgba(16, 185, 129, 0.4)',
    },
  },
  {
    id: 'ai-literacy',
    title: 'AI Literacy Certified Course',
    issuer: 'Open Institute of Artificial Intelligence',
    issuerType: 'Artificial Intelligence',
    category: 'ai',
    categoryLabel: 'AI & Machine Learning',
    date: 'Sep 2025',
    credentialId: 'OIAI25-ER35KX',
    skills: ['Artificial Intelligence', 'AI Literacy'],
    file: 'OIAI25-ER35KX.pdf',
    pdfUrl: '/assets/certificates/OIAI25-ER35KX.pdf',
    description: 'Course covering artificial intelligence literacy.',
    icon: FaRobot,
    theme: {
      accent: '#a855f7',
      gradient: 'linear-gradient(135deg, #7c3aed 0%, #d946ef 100%)',
      glow: 'rgba(217, 70, 239, 0.3)',
      badgeBg: 'rgba(168, 85, 247, 0.15)',
      badgeBorder: 'rgba(168, 85, 247, 0.4)',
    },
  },
  {
    id: 'generative-ai-bwai',
    title: 'Build with AI: ADK, Genkit & Vertex AI',
    issuer: 'Unstacked Labs',
    issuerType: 'Applied AI Accelerator',
    category: 'ai',
    categoryLabel: 'Generative AI',
    date: 'Sep - Nov 2025',
    credentialId: 'BWAI-2025-UL07',
    skills: ['ADK', 'Genkit', 'Vertex AI'],
    file: 'unstacked-labs-bwai-certificate.pdf',
    pdfUrl: '/assets/certificates/unstacked-labs-bwai-certificate.pdf',
    description: 'Build with AI training covering ADK, Genkit and Vertex AI.',
    icon: FaMagic,
    theme: {
      accent: '#ec4899',
      gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
      glow: 'rgba(236, 72, 153, 0.3)',
      badgeBg: 'rgba(236, 72, 153, 0.15)',
      badgeBorder: 'rgba(236, 72, 153, 0.4)',
    },
  },
  {
    id: 'generative-ai-training',
    title: 'Building Generative AI Applications',
    issuer: 'The Open University of Kenya & BCS Technology International',
    issuerType: 'Artificial Intelligence Training',
    category: 'ai',
    categoryLabel: 'Generative AI',
    date: '5 February 2026',
    skills: ['Generative AI Applications', 'Application Development'],
    file: 'building-generative-ai-apps.pdf',
    pdfUrl: '/assets/certificates/building-generative-ai-apps.pdf',
    description:
      'A 12-week programme jointly offered by the Open University of Kenya and BCS Technology International.',
    icon: FaRobot,
    theme: {
      accent: '#a855f7',
      gradient: 'linear-gradient(135deg, #7c3aed 0%, #d946ef 100%)',
      glow: 'rgba(217, 70, 239, 0.3)',
      badgeBg: 'rgba(168, 85, 247, 0.15)',
      badgeBorder: 'rgba(168, 85, 247, 0.4)',
    },
  },
  {
    id: 'cloud-infrastructure',
    title: 'Fundamentals of Cloud Infrastructure and Services',
    issuer: 'ICT Authority & Pathways Technologies',
    issuerType: 'Cloud Infrastructure',
    category: 'cloud',
    categoryLabel: 'Cloud & DevOps',
    date: 'Jan 2026',
    skills: ['Cloud Infrastructure', 'Cloud Services'],
    file: 'cloud-infrastructure-and-services.pdf',
    pdfUrl: '/assets/certificates/cloud-infrastructure-and-services.pdf',
    description: 'Fundamentals of cloud infrastructure and services.',
    icon: FaCloud,
    theme: {
      accent: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
      glow: 'rgba(245, 158, 11, 0.3)',
      badgeBg: 'rgba(245, 158, 11, 0.15)',
      badgeBorder: 'rgba(245, 158, 11, 0.4)',
    },
  },
  {
    id: 'ict-graduate-registration',
    title: 'ICT Graduate Registration',
    issuer: 'ICT Authority',
    issuerType: 'Professional Registration',
    category: 'professional',
    categoryLabel: 'ICT Registration',
    date: '30 Oct 2025',
    credentialId: 'ICTA/STD/PROF/15E2D7556C',
    skills: ['ICT Graduate', 'Government ICT Standards'],
    file: 'ICT Graduate.pdf',
    pdfUrl: '/assets/certificates/ICT%20Graduate.pdf',
    description:
      'Registration as an ICT Graduate under Government ICT Standards, valid for three years from 30 October 2025.',
    icon: FaGraduationCap,
    theme: {
      accent: '#0ea5e9',
      gradient: 'linear-gradient(135deg, #0284c7 0%, #0d9488 100%)',
      glow: 'rgba(2, 132, 199, 0.3)',
      badgeBg: 'rgba(14, 165, 233, 0.15)',
      badgeBorder: 'rgba(14, 165, 233, 0.4)',
    },
  },
  {
    id: 'ict-authority-ai-training',
    title: 'Artificial Intelligence Training',
    issuer: 'ICT Authority, Kenya & Pathways Technologies',
    issuerType: 'Artificial Intelligence Training',
    category: 'ai',
    categoryLabel: 'Artificial Intelligence',
    date: '19 Jul 2026',
    credentialId: 'ICTA-1784492191-7426-19256',
    skills: ['Artificial Intelligence', 'AI Training'],
    file: 'Artificial Intelligence Training.pdf',
    pdfUrl: '/assets/certificates/artificial-intelligence-training-ict-authority.pdf',
    description:
      'Artificial Intelligence Training conducted by the ICT Authority, Kenya in collaboration with Pathways Technologies.',
    icon: FaRobot,
    theme: {
      accent: '#6366f1',
      gradient: 'linear-gradient(135deg, #4f46e5 0%, #0891b2 100%)',
      glow: 'rgba(99, 102, 241, 0.3)',
      badgeBg: 'rgba(99, 102, 241, 0.15)',
      badgeBorder: 'rgba(99, 102, 241, 0.4)',
    },
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity & Emerging Technologies Awareness',
    issuer: 'ICT Authority',
    issuerType: 'Cybersecurity Awareness',
    category: 'security',
    categoryLabel: 'Cybersecurity',
    date: 'Dec 2024',
    credentialId: 'CYBER-2024-002',
    skills: ['Cybersecurity', 'Emerging Technologies'],
    file: 'cybersecurity-certificate.pdf',
    pdfUrl: '/assets/certificates/cybersecurity-certificate.pdf',
    description: 'Awareness training in cybersecurity and emerging technologies.',
    icon: FaShieldAlt,
    theme: {
      accent: '#ef4444',
      gradient: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
      glow: 'rgba(239, 68, 68, 0.3)',
      badgeBg: 'rgba(239, 68, 68, 0.15)',
      badgeBorder: 'rgba(239, 68, 68, 0.4)',
    },
  },
  {
    id: 'sql-database',
    title: 'SQL Database Training Certificate',
    issuer: 'Learnomate Technologies',
    issuerType: 'Database Systems',
    category: 'data',
    categoryLabel: 'Database & SQL',
    date: 'Jan 2024',
    credentialId: 'SQL-2024-001',
    skills: ['SQL', 'Database Systems'],
    file: 'sql-certificate.pdf',
    pdfUrl: '/assets/certificates/sql-certificate.pdf',
    description: 'SQL database training.',
    icon: FaDatabase,
    theme: {
      accent: '#3b82f6',
      gradient: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
      glow: 'rgba(37, 99, 235, 0.3)',
      badgeBg: 'rgba(59, 130, 246, 0.15)',
      badgeBorder: 'rgba(59, 130, 246, 0.4)',
    },
  },
];

// Styled Components
const ShowcaseContainer = styled.div`
  width: 100%;
  max-width: 968px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media screen and (min-width: 768px) {
    gap: 1.75rem;
  }
`;

// Metrics Highlight Ribbon
const MetricsBar = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;
  background: transparent;
  border-top: 1px solid var(--surface-outline);
  border-bottom: 1px solid var(--surface-outline);
  border-radius: 0;
  padding: 0.25rem 0;
  box-shadow: none;

  @media screen and (min-width: 440px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media screen and (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
    padding: 0.25rem 0;
    gap: 0;
  }
`;

const MetricItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;

  &:not(:last-child) {
    @media screen and (min-width: 768px) {
      border-right: 1px solid var(--surface-outline);
      padding-right: 1rem;
    }
  }
`;

const MetricIconBox = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 0.75rem;
  background: ${(p) => p.$bg || 'rgba(var(--hue-color), 69%, 61%, 0.12)'};
  color: ${(p) => p.$color || 'var(--first-color)'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
  flex-shrink: 0;
`;

const MetricText = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const MetricValue = styled.span`
  font-size: var(--normal-font-size);
  font-weight: var(--font-bold);
  color: var(--title-color);
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const MetricLabel = styled.span`
  font-size: var(--smaller-font-size);
  color: var(--text-color-light);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

// Certifications Grid
const CardsGrid = styled(motion.div)`
  display: grid;
  gap: 1.5rem;
  grid-template-columns: 1fr;

  @media screen and (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const CardWrapper = styled.div`
  height: 100%;
  border-radius: 0.75rem;
`;

const CertCardContainer = styled(motion.div)`
  background: var(--container-color);
  border-radius: 1rem;
  border: 1px solid var(--surface-outline);
  position: relative;
  overflow: hidden;
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 6px 20px var(--shadow-light);

  &:hover {
    border-color: var(--first-color);
    box-shadow: 0 14px 28px var(--shadow-light);
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
`;

const CategoryBadge = styled.span`
  background: var(--badge-bg);
  color: var(--first-color);
  font-size: 0.65rem;
  font-weight: var(--font-medium);
  padding: 0.3rem 0.6rem;
  border-radius: 999px;
`;

const VerifiedIndicator = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: var(--badge-bg);
  color: var(--text-color);
  font-size: var(--smaller-font-size);
  font-weight: var(--font-medium);
  padding: 0.25rem 0.55rem;
  border-radius: 999px;
  border: 1px solid var(--surface-outline);
`;

const PulseDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #10b981;
`;

// Floating 3D Icon Medallion
const MedallionWrap = styled.div`
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border-radius: 0.75rem;
  background: var(--badge-bg);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MedallionInner = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 0.75rem;
  background: var(--badge-bg);
  color: var(--first-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
`;

// Card Main Content Area
const CardBody = styled.div`
  padding: 1rem 1.25rem 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.6rem;
`;

const CardTitle = styled.h3`
  font-size: 1.05rem;
  font-weight: var(--font-semi-bold);
  color: var(--title-color);
  line-height: 1.35;
  transition: color 0.25s ease;
  margin-top: 0;

  ${CertCardContainer}:hover & {
    color: var(--first-color);
  }
`;

const IssuerRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

const IssuerName = styled.span`
  font-size: var(--small-font-size);
  color: var(--first-color);
  font-weight: var(--font-medium);
  display: flex;
  align-items: center;
  gap: 0.35rem;
`;

const IssueYear = styled.span`
  font-size: var(--smaller-font-size);
  color: var(--text-color-light);
  display: flex;
  align-items: center;
  gap: 0.3rem;
  background: var(--surface-outline);
  padding: 0.15rem 0.5rem;
  border-radius: 0.4rem;
`;

// Interactive Credential ID Bar with Copy Feature
const CredentialBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--body-color);
  border: 1px dashed var(--surface-outline);
  border-radius: 0.6rem;
  padding: 0.35rem 0.6rem;
  font-size: 0.72rem;
  color: var(--text-color);
`;

const CredentialIdText = styled.span`
  font-family: monospace;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--title-color);
`;

const CopyButton = styled.button`
  background: none;
  border: none;
  color: ${(p) => (p.$copied ? '#10b981' : 'var(--text-color-light)')};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.15rem 0.4rem;
  border-radius: 0.35rem;
  transition: all 0.2s ease;

  &:hover {
    color: ${(p) => (p.$copied ? '#10b981' : 'var(--first-color)')};
    background: var(--container-color);
  }
`;

const CardDescription = styled.p`
  font-size: var(--small-font-size);
  color: var(--text-color);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 0.2rem 0;
`;

// Skills Chips
const SkillsWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  padding-top: 0.15rem;
`;

const SkillBadge = styled.span`
  font-size: 0.7rem;
  padding: 0.2rem 0.5rem;
  border-radius: 0.4rem;
  background: var(--badge-bg);
  color: var(--text-color);
  border: 1px solid transparent;
  font-weight: 500;
`;

// Card Interactive Actions
const CardActions = styled.div`
  display: grid;
  grid-template-columns: ${(p) => (p.$hasPdf ? 'repeat(2, 1fr)' : '1fr')};
  gap: 0.6rem;
  padding-top: 0.85rem;
  margin-top: auto;
  border-top: 1px solid var(--surface-outline);
`;

const ActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  font-size: var(--small-font-size);
  font-weight: var(--font-medium);
  padding: 0.55rem 0.75rem;
  border-radius: 0.65rem;
  cursor: pointer;
  transition: all 0.25s ease;
  border: 1px solid transparent;

  ${(p) =>
    p.$primary
      ? css`
          background: var(--first-color);
          color: #ffffff;
          box-shadow: none;
          &:hover {
            opacity: 0.92;
          }
        `
      : css`
          background: var(--body-color);
          color: var(--title-color);
          border-color: var(--surface-outline);
          &:hover {
            border-color: var(--first-color);
            color: var(--first-color);
            transform: translateY(-2px);
          }
        `}
`;

const ActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  font-size: var(--small-font-size);
  font-weight: var(--font-medium);
  padding: 0.55rem 0.75rem;
  border-radius: 0.65rem;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.25s ease;
  background: var(--body-color);
  color: var(--title-color);
  border: 1px solid var(--surface-outline);

  &:hover {
    border-color: var(--first-color);
    color: var(--first-color);
    transform: translateY(-2px);
  }
`;

// Empty State
const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 1rem;
  background: var(--container-color);
  border: 1px dashed var(--surface-outline);
  border-radius: 1.25rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

// Modal Styles (for Full Certificate Inspection)
const ModalOverlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.78);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  z-index: var(--z-modal, 1000);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;

  @media screen and (min-width: 480px) {
    padding: 1rem;
  }

  @media screen and (min-width: 768px) {
    padding: 1.5rem;
  }
`;

const ModalContent = styled(motion.div)`
  background: var(--container-color);
  border: 1px solid var(--surface-outline);
  border-radius: 1rem;
  width: 100%;
  max-width: 920px;
  max-height: 94vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45);

  @media screen and (min-width: 768px) {
    border-radius: 1.25rem;
    max-height: 90vh;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1rem;
  border-bottom: 1px solid var(--surface-outline);
  background: var(--body-color);

  @media screen and (min-width: 768px) {
    padding: 1.1rem 1.5rem;
  }
`;

const ModalTitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
  padding-right: 0.5rem;
`;

const ModalTitle = styled.h3`
  font-size: clamp(0.95rem, 2.5vw + 0.25rem, 1.25rem);
  color: var(--title-color);
  margin: 0;
  word-break: break-word;
`;

const ModalSubtitle = styled.span`
  font-size: var(--smaller-font-size);
  color: var(--first-color);
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-wrap: wrap;
`;

const ModalCloseBtn = styled.button`
  background: var(--container-color);
  border: 1px solid var(--surface-outline);
  color: var(--title-color);
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 0.95rem;
  flex-shrink: 0;
  transition: all 0.2s ease;

  &:hover {
    background: var(--first-color);
    color: #ffffff;
    border-color: var(--first-color);
  }
`;

const ModalBody = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  flex: 1;
  overflow-y: auto;

  @media screen and (min-width: 768px) {
    grid-template-columns: 1.3fr 1fr;
  }
`;

const IframePreviewWrap = styled.div`
  width: 100%;
  height: 280px;
  background: #1a1a1a;
  position: relative;
  display: flex;
  flex-direction: column;

  @media screen and (min-width: 480px) {
    height: 340px;
  }

  @media screen and (min-width: 768px) {
    height: 100%;
    min-height: 460px;
  }
`;

const CertificateIframe = styled.iframe`
  width: 100%;
  height: 100%;
  border: none;
  background: #ffffff;
`;

const PreviewNotice = styled.div`
  display: grid;
  place-items: center;
  height: 100%;
  min-height: 280px;
  padding: 2rem;
  color: #ffffff;
  text-align: center;
  background: #1a1a1a;
`;

const ModalDetailsPanel = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  background: var(--container-color);
  overflow-y: auto;
`;

const DetailBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

const DetailLabel = styled.span`
  font-size: var(--smaller-font-size);
  color: var(--text-color-light);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 600;
`;

const DetailValue = styled.span`
  font-size: var(--normal-font-size);
  color: var(--title-color);
  font-weight: var(--font-medium);
`;

const ModalFooter = styled.div`
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--surface-outline);
  background: var(--body-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

// Motion Variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.38, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
};

// Main CertificationsShowcase Component
const CertificationsShowcase = () => {
  const [activeModalCert, setActiveModalCert] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const certificatePdfCount = CERTIFICATES_DATA.filter((cert) => cert.pdfUrl).length;

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModalCert(null);
      }
    };
    if (activeModalCert) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeModalCert]);

  // Copy Credential ID to clipboard
  const handleCopyId = (e, cert) => {
    e.stopPropagation();
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(cert.credentialId);
      setCopiedId(cert.id);
      setTimeout(() => {
        setCopiedId(null);
      }, 2200);
    }
  };

  const filteredCerts = CERTIFICATES_DATA;

  return (
    <ShowcaseContainer>
      {/* Credential Metrics Bar */}
      <MetricsBar>
        <MetricItem>
          <MetricIconBox $color="#10b981" $bg="rgba(16, 185, 129, 0.12)">
            <FaAward />
          </MetricIconBox>
          <MetricText>
            <MetricValue>{CERTIFICATES_DATA.length}</MetricValue>
            <MetricLabel>Certificates & training</MetricLabel>
          </MetricText>
        </MetricItem>

        <MetricItem>
          <MetricIconBox $color="#3b82f6" $bg="rgba(59, 130, 246, 0.12)">
            <FaFilePdf />
          </MetricIconBox>
          <MetricText>
            <MetricValue>{certificatePdfCount}</MetricValue>
            <MetricLabel>Certificate PDFs available</MetricLabel>
          </MetricText>
        </MetricItem>
      </MetricsBar>

      {/* Cards Grid */}
      <AnimatePresence mode="wait">
        {filteredCerts.length > 0 ? (
          <CardsGrid
            key="all-certificates"
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit="hidden"
          >
            {filteredCerts.map((cert) => {
              const Icon = cert.icon;

              return (
                <CardWrapper
                  key={cert.id}
                >
                  <CertCardContainer
                    variants={cardItemVariants}
                  >
                    <CardBody>
                      <CardHeader>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                          <MedallionWrap>
                            <MedallionInner>
                              <Icon />
                            </MedallionInner>
                          </MedallionWrap>
                          <CategoryBadge>{cert.categoryLabel}</CategoryBadge>
                        </div>
                        <VerifiedIndicator>
                          <FaAward aria-hidden="true" />
                          Training
                        </VerifiedIndicator>
                      </CardHeader>

                      <CardTitle>
                        {cert.title}
                      </CardTitle>

                      <IssuerRow>
                        <IssuerName>
                          <FaBuilding size={11} /> {cert.issuer}
                        </IssuerName>
                        <IssueYear>
                          <FaCalendarAlt size={10} /> {cert.date}
                        </IssueYear>
                      </IssuerRow>

                      <CardDescription>{cert.description}</CardDescription>

                      <SkillsWrapper>
                        {cert.skills.slice(0, 3).map((skill) => (
                          <SkillBadge
                            key={skill}
                          >
                            {skill}
                          </SkillBadge>
                        ))}
                        {cert.skills.length > 3 && (
                          <SkillBadge>+{cert.skills.length - 3} more</SkillBadge>
                        )}
                      </SkillsWrapper>

                      <CardActions $hasPdf={Boolean(cert.pdfUrl)}>
                        <ActionBtn
                          $primary
                          onClick={() => setActiveModalCert(cert)}
                          aria-label={`Preview Certificate ${cert.title}`}
                        >
                          <FaEye /> Quick View
                        </ActionBtn>

                        {cert.pdfUrl && (
                          <ActionLink
                            href={cert.pdfUrl}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Download PDF for ${cert.title}`}
                          >
                            <FaDownload /> PDF
                          </ActionLink>
                        )}
                      </CardActions>
                    </CardBody>
                  </CertCardContainer>
                </CardWrapper>
              );
            })}
          </CardsGrid>
        ) : (
          <EmptyState>
            <FaCertificate size={36} color="var(--first-color)" />
            <h4 style={{ color: 'var(--title-color)', margin: 0 }}>
              No certificates match your query
            </h4>
            <p style={{ color: 'var(--text-color)', margin: 0, fontSize: 'var(--small-font-size)' }}>
              Try searching with different keywords or reset your filters.
            </p>
          </EmptyState>
        )}
      </AnimatePresence>

      {/* Interactive Certificate Preview Modal */}
      <AnimatePresence>
        {activeModalCert && (
          <ModalOverlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalCert(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-cert-title"
          >
            <ModalContent
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <ModalHeader>
                <ModalTitleGroup>
                  <ModalTitle id="modal-cert-title">
                    {activeModalCert.title}
                  </ModalTitle>
                  <ModalSubtitle>
                    <FaCertificate color="#10b981" /> {activeModalCert.issuer} •{' '}
                    {activeModalCert.categoryLabel}
                  </ModalSubtitle>
                </ModalTitleGroup>
                <ModalCloseBtn
                  onClick={() => setActiveModalCert(null)}
                  aria-label="Close Certificate Preview"
                >
                  <FaTimes />
                </ModalCloseBtn>
              </ModalHeader>

              <ModalBody>
                {/* Live PDF Viewer Embedded */}
                {activeModalCert.pdfUrl ? (
                  <IframePreviewWrap>
                    <CertificateIframe
                      src={`${activeModalCert.pdfUrl}#toolbar=0`}
                      title={`Certificate PDF: ${activeModalCert.title}`}
                    />
                  </IframePreviewWrap>
                ) : (
                  <PreviewNotice role="status">
                    No certificate PDF is available for this training yet.
                  </PreviewNotice>
                )}

                {/* Certificate and training details */}
                <ModalDetailsPanel>
                  <DetailBlock>
                    <DetailLabel>Issuing Organization</DetailLabel>
                    <DetailValue>{activeModalCert.issuer}</DetailValue>
                  </DetailBlock>

                  <DetailBlock>
                    <DetailLabel>Training area</DetailLabel>
                    <DetailValue>{activeModalCert.categoryLabel}</DetailValue>
                  </DetailBlock>

                  {activeModalCert.credentialId && (
                    <DetailBlock>
                      <DetailLabel>Credential ID</DetailLabel>
                      <CredentialBar style={{ marginTop: '0.2rem' }}>
                        <CredentialIdText>{activeModalCert.credentialId}</CredentialIdText>
                        <CopyButton
                          $copied={copiedId === activeModalCert.id}
                          onClick={(e) => handleCopyId(e, activeModalCert)}
                          aria-label={`Copy Credential ID for ${activeModalCert.title}`}
                        >
                          {copiedId === activeModalCert.id ? (
                            <>
                              <FaCheck /> Copied!
                            </>
                          ) : (
                            <>
                              <FaCopy /> Copy
                            </>
                          )}
                        </CopyButton>
                      </CredentialBar>
                    </DetailBlock>
                  )}

                  <DetailBlock>
                    <DetailLabel>Date / period</DetailLabel>
                    <DetailValue>{activeModalCert.date}</DetailValue>
                  </DetailBlock>

                  <DetailBlock>
                    <DetailLabel>About This Program</DetailLabel>
                    <p
                      style={{
                        fontSize: 'var(--small-font-size)',
                        color: 'var(--text-color)',
                        lineHeight: 1.6,
                        margin: 0,
                      }}
                    >
                      {activeModalCert.description}
                    </p>
                  </DetailBlock>

                  <DetailBlock>
                    <DetailLabel>Course topics</DetailLabel>
                    <SkillsWrapper style={{ marginTop: '0.4rem' }}>
                      {activeModalCert.skills.map((s) => (
                        <SkillBadge
                          key={s}
                          $accentColor={activeModalCert.theme.accent}
                          $badgeBg={activeModalCert.theme.badgeBg}
                        >
                          {s}
                        </SkillBadge>
                      ))}
                    </SkillsWrapper>
                  </DetailBlock>
                </ModalDetailsPanel>
              </ModalBody>

              <ModalFooter>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <VerifiedIndicator style={{ background: 'var(--surface-outline)', color: 'var(--title-color)' }}>
                    <PulseDot />
                    Certificate & training details
                  </VerifiedIndicator>
                </div>

                {activeModalCert.pdfUrl && (
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <ActionLink
                      href={activeModalCert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaExternalLinkAlt /> Open in New Tab
                    </ActionLink>

                    <ActionLink
                      href={activeModalCert.pdfUrl}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        background: activeModalCert.theme.accent,
                        color: '#ffffff',
                        borderColor: 'transparent',
                      }}
                    >
                      <FaDownload /> Download PDF
                    </ActionLink>
                  </div>
                )}
              </ModalFooter>
            </ModalContent>
          </ModalOverlay>
        )}
      </AnimatePresence>
    </ShowcaseContainer>
  );
};

export default CertificationsShowcase;
