import styled, { css } from 'styled-components';

type Variant = 'full' | 'mobile';

export interface StyledSlideProps {
  $variant?: Variant;
  $active?: boolean;
}

const slideVariantStyles = {
  full: css`
    min-width: 100%;
    height: 500px;
    padding: ${({ theme }) => theme.spacing.xl};
  `,
  mobile: css`
    min-width: 320px;
    height: 400px;
    padding: ${({ theme }) => theme.spacing.lg};
    border-radius: ${({ theme }) => theme.borderRadius.lg};
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  `,
};

export const StyledSlide = styled.div<StyledSlideProps>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  flex-shrink: 0;
  scroll-snap-align: start;
  transition: all 0.3s ease-in-out;
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily};

  ${({ $variant = 'full' }) => slideVariantStyles[$variant]}
`;

export const SlideTrack = styled.div<{ $variant?: Variant }>`
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md} 0;

  ${({ $variant = 'full' }) =>
    $variant === 'full'
      ? css`
          width: 100%;
        `
      : css`
          width: 100%;
          max-width: 360px;
          margin: 0 auto;
          border-radius: ${({ theme }) => theme.borderRadius.lg};
        `}

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const SlideDots = styled.div`
  display: flex;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.sm} 0;
`;

export const SlideDot = styled.button<{ $active?: boolean }>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  padding: 0;
  transition: all 0.2s ease-in-out;
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.primary : theme.colors.text.disabled};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const SlideArrow = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid ${({ theme }) => theme.colors.primary};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
  font-size: 1.2rem;
  transition: all 0.2s ease-in-out;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary};
    color: #ffffff;
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
`;

export const SlideArrowLeft = styled(SlideArrow)`
  left: ${({ theme }) => theme.spacing.sm};
`;

export const SlideArrowRight = styled(SlideArrow)`
  right: ${({ theme }) => theme.spacing.sm};
`;

export const SlideBanner = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const SlideWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const SlideControls = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.md};
`;
