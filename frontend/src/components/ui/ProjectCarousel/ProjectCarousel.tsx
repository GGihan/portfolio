import styles from './ProjectCarousel.module.css';
import { useState } from 'react';
import { Carousel } from '@mantine/carousel';
import { Image, Modal, UnstyledButton } from '@mantine/core';
import type { EmblaCarouselType } from 'embla-carousel';

interface ProjectCarouselProps {
  images: string[];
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
        {images.map((src, index) => (
          <Carousel.Slide key={src}>
            <UnstyledButton
              onClick={() => handleOpen(index)}
              aria-label={`View ${title} screenshot ${index + 1} full size`}
              w="100%"
              style={{ display: 'block' }}
            >
              <Image
                src={src}
                alt={`${title} screenshot ${index + 1}`}
                fit="contain" // or "cover"
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                style={{ aspectRatio: '16 / 9', width: '100%' }}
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
          {images.map((src, index) => (
            <Carousel.Slide key={src}>
              <Image
                src={src}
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
