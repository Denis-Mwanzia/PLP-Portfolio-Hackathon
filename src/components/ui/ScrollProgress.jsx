import React from 'react';
import styled from 'styled-components';
import { useScrollProgress } from '../../hooks/useScrollProgress';

const Bar = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  width: ${(p) => p.$width}%;
  max-width: 100vw;
  background: var(--accent-gradient);
  box-shadow: 0 0 12px var(--shadow-glow);
  z-index: 1200;
  pointer-events: none;
  transition: width 0.1s linear;
`;

const ScrollProgress = () => {
  const progress = useScrollProgress();
  return <Bar $width={progress} aria-hidden="true" />;
};

export default ScrollProgress;
