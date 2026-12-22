import styles from './ProjectCarousel.module.css';
import { useState } from 'react';
import { Carousel } from '@mantine/carousel';
import { Modal, UnstyledButton } from '@mantine/core';
import type { EmblaCarouselType } from 'embla-carousel';
import { ResponsiveImage } from '@/components/wrapper/ResponsiveImage/ResponsiveImage';
import type { Picture } from 'vite-imagetools';

interface ProjectCarouselProps {
  images: Picture[];
  title: string;
  classNameCarousel: string;
}

export function ProjectCarousel({
  images,
  title,
  classNameCarousel,
}: ProjectCarouselProps) {
  const [modalOpened, setModalOpened] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [inlineEmbla, setInlineEmbla] = useState<EmblaCarouselType | null>(
    null,
  );

  const handleClose = () => {
    setModalOpened(false);
    inlineEmbla?.scrollTo(activeSlide, true);
  };

  const handleOpen = (index: number) => {
    setActiveSlide(index);
    setModalOpened(true);
  };

  return (
    <>
      {/* Inline carousel */}
      <Carousel
        className={classNameCarousel}
        withIndicators
        classNames={{
          control: styles.control,
          indicator: styles.indicator,
          indicators: styles.indicators,
        }}
        emblaOptions={{ loop: true }}
        getEmblaApi={setInlineEmbla}
        onSlideChange={setActiveSlide}
      >
        {images.map((picture, index) => (
          <Carousel.Slide key={picture.img.src}>
            <UnstyledButton
              onClick={() => handleOpen(index)}
              aria-label={`View ${title} screenshot ${index + 1} full size`}
              w="100%"
              style={{ display: 'block' }}
            >
              <ResponsiveImage
                src={picture}
                sizes="(min-width: 64em) 950px, 100vw"
                alt={`${title} screenshot ${index + 1}`}
                fit="contain"
                style={{ aspectRatio: '16 / 9', width: '100%' }}
                priority={index === 0}
              />
            </UnstyledButton>
          </Carousel.Slide>
        ))}
      </Carousel>
      {/* Lightbox modal carousel */}
      <Modal
        classNames={{ content: styles.modalContent }}
        opened={modalOpened}
        onClose={handleClose}
        size="90%"
        centered
        padding="xs"
        title={`${title} (${activeSlide + 1} / ${images.length})`}
        closeButtonProps={{
          size: 'xl',
          iconSize: 24,
        }}
      >
        <Carousel
          withIndicators
          classNames={{
            control: styles.control,
            indicator: styles.indicator,
            indicators: styles.indicators,
          }}
          initialSlide={activeSlide}
          emblaOptions={{ loop: true }}
          onSlideChange={setActiveSlide}
        >
          {images.map((picture, index) => (
            <Carousel.Slide key={picture.img.src}>
              <ResponsiveImage
                src={picture}
                sizes="80vw"
                alt={`${title} screenshot ${index + 1} enlarged`}
                fit="contain"
                mah="75vh"
              />
            </Carousel.Slide>
          ))}
        </Carousel>
      </Modal>
    </>
  );
}
