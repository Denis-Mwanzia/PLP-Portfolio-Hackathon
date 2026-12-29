import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowUp } from 'react-icons/fa';

const ScrollUpBtn = styled(motion.button)`
  position: fixed;
  right: 1rem;
  bottom: calc(var(--header-height, 3rem) + 1.25rem);
  background-color: var(--first-color);
  opacity: 0.92;
  padding: 0.55rem 0.65rem;
  border-radius: 0.5rem;
  z-index: var(--z-tooltip);
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  color: #fff;
  font-size: 1.05rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 14px rgba(var(--hue-color), 69%, 61%, 0.35);

  &:hover {
    background-color: var(--first-color-alt);
    opacity: 1;
    transform: translateY(-0.25rem);
    box-shadow: 0 6px 20px rgba(var(--hue-color), 69%, 61%, 0.45);
  }

  @media screen and (min-width: 768px) {
    right: 1.75rem;
    bottom: 2.5rem;
  }
`;

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY >= 560) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <ScrollUpBtn
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.9, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          <FaArrowUp />
        </ScrollUpBtn>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
