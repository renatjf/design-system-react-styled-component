import {
  useRef,
  useState,
  useCallback,
  type ReactNode,
  type HTMLAttributes,
} from 'react';
import type { StyledSlideProps } from './Slide.styles';
import {
  StyledSlide,
  SlideTrack,
  SlideDots,
  SlideDot,
  SlideArrowLeft,
  SlideArrowRight,
  SlideBanner,
  SlideWrapper,
  SlideControls,
} from './Slide.styles';

type Variant = 'full' | 'mobile';

type SlideProps = HTMLAttributes<HTMLDivElement> & {
  variant?: Variant;
  slides: { id: string; content: ReactNode }[];
};

export function Slide({
  variant = 'full',
  slides,
  ...props
}: SlideProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;

    const slideWidth = track.children[0]?.clientWidth ?? 0;
    track.scrollTo({ left: slideWidth * index, behavior: 'smooth' });
    setActiveIndex(index);
  }, []);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const slideWidth = track.children[0]?.clientWidth ?? 1;
    const newIndex = Math.round(track.scrollLeft / slideWidth);
    if (newIndex !== activeIndex && newIndex >= 0 && newIndex < slides.length) {
      setActiveIndex(newIndex);
    }
  }, [activeIndex, slides.length]);

  const goNext = useCallback(() => {
    if (activeIndex < slides.length - 1) scrollTo(activeIndex + 1);
  }, [activeIndex, slides.length, scrollTo]);

  const goPrev = useCallback(() => {
    if (activeIndex > 0) scrollTo(activeIndex - 1);
  }, [activeIndex, scrollTo]);

  return (
    <SlideWrapper {...props}>
      <SlideBanner>
        <SlideArrowLeft onClick={goPrev} disabled={activeIndex === 0}>
          ‹
        </SlideArrowLeft>

        <SlideTrack
          ref={trackRef}
          $variant={variant}
          onScroll={handleScroll}
        >
          {slides.map((slide) => (
            <StyledSlide
              key={slide.id}
              $variant={variant}
              $active={slide.id === slides[activeIndex]?.id}
            >
              {slide.content}
            </StyledSlide>
          ))}
        </SlideTrack>

        <SlideArrowRight onClick={goNext} disabled={activeIndex === slides.length - 1}>
          ›
        </SlideArrowRight>
      </SlideBanner>

      <SlideControls>
        <SlideDots>
          {slides.map((slide, index) => (
            <SlideDot
              key={slide.id}
              $active={index === activeIndex}
              onClick={() => scrollTo(index)}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </SlideDots>
      </SlideControls>
    </SlideWrapper>
  );
}
