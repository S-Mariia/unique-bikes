'use client';
import React, { useRef, useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Image from 'next/image';
import { Slide } from '@/types/multiImagesSlider';

interface IMultiImagesSliderProps {
  slides: Slide[];
}

const MultiImagesSlider: React.FC<IMultiImagesSliderProps> = ({ slides }) => {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative px-5 overflow-visible">
      <Swiper
        modules={[Navigation]}
        navigation={
          mounted
            ? {
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }
            : false
        }
        onBeforeInit={(swiper) => {
          if (
            swiper.params.navigation &&
            typeof swiper.params.navigation !== 'boolean'
          ) {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }
        }}
        spaceBetween={40}
        slidesPerView={3}
        slidesPerGroup={1}
        breakpoints={{
          320: { slidesPerView: 1, slidesPerGroup: 1, spaceBetween: 0 },
          768: { slidesPerView: 2, slidesPerGroup: 1, spaceBetween: 30 },
          1024: { slidesPerView: 3, slidesPerGroup: 1, spaceBetween: 40 },
        }}
      >
        {slides?.map((slide: Slide, index: number) => (
          <SwiperSlide key={index} className="w-auto">
            <div className="w-full flex justify-center items-center">
              <div className="justify-self-center flex flex-col justify-center gap-[15px]">
                <Image
                  src={slide.img}
                  alt={`Photo ${index}`}
                  width={600}
                  height={600}
                  className="aspect-[1/1] object-cover object-top"
                />
                <div className="uppercase md:text-24px sm:text-18px text-14px text-center text-black dark:text-white">
                  {slide.title}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        ref={prevRef}
        className="absolute left-[-30px] md:left-[-40px] top-1/2 -translate-y-1/2 z-10 w-[44px] h-[44px] rounded-full flex items-center justify-center transition-colors bg-black/20 hover:bg-black/40"
        aria-label="Previous slide"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-white"
        >
          <path d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        ref={nextRef}
        className="absolute right-[-30px] md:right-[-40px] top-1/2 -translate-y-1/2 z-10 w-[44px] h-[44px] rounded-full flex items-center justify-center transition-colors bg-black/20 hover:bg-black/40"
        aria-label="Next slide"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-white"
        >
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
};

export default MultiImagesSlider;
