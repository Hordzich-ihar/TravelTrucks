"use client";

import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton/Skeleton";
import { useCallback, useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import type { CamperDetails } from "@/types/camper";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import css from "./CamperGallery.module.css";

type CamperGalleryProps = {
  camper: CamperDetails;
};

export function CamperGallery({ camper }: CamperGalleryProps) {
  const images = camper.gallery;
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeImage = activeIndex === null ? null : images[activeIndex];
  const hasManyImages = images.length > 1;

  const showPreviousImage = useCallback(() => {
    setActiveIndex((currentIndex) => {
      if (currentIndex === null) {
        return currentIndex;
      }

      return currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    });
  }, [images.length]);

  const showNextImage = useCallback(() => {
    setActiveIndex((currentIndex) => {
      if (currentIndex === null) {
        return currentIndex;
      }

      return currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    });
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowLeft") {
        showPreviousImage();
      }

      if (event.key === "ArrowRight") {
        showNextImage();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [activeIndex, showNextImage, showPreviousImage]);

  return (
    <div className={css.gallery}>
      {images.length > 0 ? (
        <>
          <Swiper
            className={css.mainSwiper}
            loop={images.length > 1}
            navigation={images.length > 1}
            modules={[FreeMode, Navigation, Thumbs]}
            spaceBetween={16}
            thumbs={{
              swiper:
                thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
            }}
          >
            {images.map((image, index) => (
              <SwiperSlide key={image.id ?? `${image.original}-${index}`}>
                <button
                  className={css.mainButton}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Open ${camper.name} photo ${index + 1}`}
                >
                  <Image
                    className={css.main}
                    src={image.original || image.thumb}
                    alt={`${camper.name} photo ${index + 1}`}
                    width={638}
                    height={505}
                    priority={index === 0}
                  />
                </button>
              </SwiperSlide>
            ))}
          </Swiper>

          <Swiper
            className={css.thumbsSwiper}
            freeMode
            loop={images.length > 4}
            modules={[FreeMode, Navigation, Thumbs]}
            onSwiper={setThumbsSwiper}
            slidesPerView={4}
            spaceBetween={31}
            watchSlidesProgress
          >
            {images.map((image, index) => (
              <SwiperSlide key={image.id ?? `${image.thumb}-${index}`}>
                <Image
                  className={css.thumb}
                  src={image.thumb || image.original}
                  alt={`${camper.name} thumbnail ${index + 1}`}
                  width={136}
                  height={144}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </>
      ) : (
        <Skeleton className={css.mainFallback} label="Loading camper gallery" />
      )}
      {activeImage ? (
        <div
          className={css.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`${camper.name} image gallery`}
          onClick={() => setActiveIndex(null)}
        >
          <button
            className={css.closeButton}
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close gallery"
          >
            <FiX aria-hidden="true" />
          </button>

          {hasManyImages ? (
            <button
              className={`${css.lightboxArrow} ${css.previousButton}`}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPreviousImage();
              }}
              aria-label="Previous image"
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
          ) : null}

          <div
            className={css.lightboxImageWrap}
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              className={css.lightboxImage}
              src={activeImage.original || activeImage.thumb}
              alt={`${camper.name} enlarged photo ${(activeIndex ?? 0) + 1}`}
              fill
              sizes="80vw"
            />
          </div>

          {hasManyImages ? (
            <button
              className={`${css.lightboxArrow} ${css.nextButton}`}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNextImage();
              }}
              aria-label="Next image"
            >
              <FiChevronRight aria-hidden="true" />
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
