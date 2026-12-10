'use client';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-cube';
import { Autoplay, EffectCube } from 'swiper/modules';


const HeroSwiper = () => {

  return (
    <div className="mx-auto ps-5">
      <Swiper
        effect={'cube'}
        grabCursor={true}
				loop={true}
        cubeEffect={{
          shadow: true,
          slideShadows: true,
          shadowOffset: 20,
          shadowScale: 0.94,
        }}
				autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        modules={[EffectCube, Autoplay]}
        className="hero-swiper ps-4 position-relative"
      >
        <SwiperSlide>
          <img src="slide-1.jpg" className='w-100 h-100' />
        </SwiperSlide>
        <SwiperSlide>
          <img src="slide-2.jpg" className='w-100 h-100' />
        </SwiperSlide>
        <SwiperSlide>
          <img src="slide-3.jpg" className='w-100 h-100' />
        </SwiperSlide>
        <SwiperSlide>
          <img src="slide-4.jpg" className='w-100 h-100' />
        </SwiperSlide>
        <SwiperSlide>
          <img src="slide-5.jpg" className='w-100 h-100' />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HeroSwiper;
