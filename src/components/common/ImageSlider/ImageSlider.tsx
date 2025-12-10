'use client';
import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Image from 'next/image';

interface IImageSliderProps {
  images: string[];
}

const ImageSlider: React.FC<IImageSliderProps> = ({ images }) => {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  return (
    <div className="relative w-full max-w-[1200px] h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-[90vh] mx-auto overflow-visible rounded-xl shadow-2xl">
      <Swiper
        modules={[Navigation]}
        speed={300}
        loop={images.length > 1}
        slidesPerView={1}
        spaceBetween={0}
        allowTouchMove={true}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onInit={(swiper) => {
          if (
            swiper.params.navigation &&
            typeof swiper.params.navigation !== 'boolean'
          ) {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
          }
        }}
        className="h-full"
      >
        {images.map((src, index) => (
          <SwiperSlide
            key={index}
            className="h-full flex items-center justify-center relative"
          >
            <div className="absolute inset-0">
              <Image
                src={src}
                alt={`Background ${index}`}
                fill
                className="object-cover object-center filter blur-3xl brightness-50"
                priority
              />
            </div>

            <div className="relative z-10 flex justify-center items-center h-full w-full px-4 sm:px-6 md:px-12 lg:px-0">
              <Image
                src={src}
                alt={`Photo ${index}`}
                width={1200}
                height={1200}
                className="max-h-[50vh] sm:max-h-[60vh] md:max-h-[75vh] px-[30px] lg:max-h-[80vh] lg:px-[100px] sm:px-[60px] object-contain rounded-3xl transition-transform duration-500 hover:scale-105"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        ref={prevRef}
        aria-label="Previous slide"
        className="absolute left-2 sm:left-4 md:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-50 w-10 sm:w-12 md:w-14 h-10 sm:h-12 md:h-14 flex items-center justify-center bg-white/30 hover:bg-white/50 rounded-full shadow-lg transition"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            d="M15 19l-7-7 7-7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <button
        ref={nextRef}
        aria-label="Next slide"
        className="absolute right-2 sm:right-4 md:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-50 w-10 sm:w-12 md:w-14 h-10 sm:h-12 md:h-14 flex items-center justify-center bg-white/30 hover:bg-white/50 rounded-full shadow-lg transition"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
};

export default ImageSlider;
