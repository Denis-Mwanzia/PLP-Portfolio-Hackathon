import React, { useState, useCallback, useEffect } from 'react';
import styled from 'styled-components';

const ImageContainer = styled.div`
  position: relative;
  overflow: hidden;
  background: var(--container-color);
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: ${(props) => props.$minHeight || '200px'};
`;

const StyledImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.3s ease;
  opacity: ${(props) => (props.$loaded ? 1 : 0)};
`;

const Placeholder = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, var(--surface-outline) 25%, var(--container-color) 50%, var(--surface-outline) 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;

  @keyframes loading {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }
`;

const LazyImage = ({
  src,
  alt,
  minHeight,
  sizes,
  srcSet,
  width,
  height,
  decoding = 'async',
  ...props
}) => {
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const [containerEl, setContainerEl] = useState(null);

  const refCallback = useCallback((node) => {
    setContainerEl(node);
  }, []);

  useEffect(() => {
    if (!containerEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(containerEl);
    return () => observer.disconnect();
  }, [containerEl]);

  return (
    <ImageContainer ref={refCallback} $minHeight={minHeight} {...props}>
      {!loaded && <Placeholder />}
      {inView && (
        <StyledImage
          src={src}
          alt={alt}
          $loaded={loaded}
          onLoad={() => setLoaded(true)}
          loading="lazy"
          decoding={decoding}
          sizes={sizes}
          srcSet={srcSet}
          width={width}
          height={height}
        />
      )}
    </ImageContainer>
  );
};

export default LazyImage;
