// Swipers.jsx
"use client";

import img1 from "../assets/DSC00503.webp";
import img2 from "../assets/IMAGE-1-13.webp";
import img3 from "../assets/images_1.webp";
import leaf1 from "../assets/pngwing.com.png";
import leaf2 from "../assets/pngwing2.com.png";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-cards";
import "swiper/css/autoplay";

// Import required modules
import { Navigation, Pagination, EffectCards, Autoplay } from "swiper/modules";

const Swipers = () => {
  return (
    <div className="flex justify-center items-center">
      <div>
        <img src={leaf1} alt="" className="xl:w-100 lg:w-70 ml-20 md:w-50 hidden" />
      </div>
      <div className="w-full max-w-md mx-auto">
        <Swiper
          modules={[EffectCards]}
          effect="cards"
          grabCursor={true}
          className="w-80 h-96 mySwiper"
        >
          <SwiperSlide>
            <div className="relative w-full h-full">
              <img
                src={img1}
                alt="Slide 1"
                className="w-full h-full object-cover rounded-2xl"
              />
              <div className="absolute bottom-4 left-0 right-0 text-center bg-[#f8f8ec] text-black text-lg font-semibold py-2 rounded-b-2xl">
                Rubber Plant
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="relative w-full h-full">
              <img
                src={img2}
                alt="Slide 1"
                className="w-full h-full object-cover rounded-2xl"
              />
              <div className="absolute bottom-4 left-0 right-0 text-center bg-[#f8f8ec] text-black text-lg font-semibold py-2 rounded-b-2xl">
                Pothos
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="relative w-full h-full">
              <img
                src={img3}
                alt="Slide 1"
                className="w-full h-full object-cover rounded-2xl"
              />
              <div className="absolute bottom-4 left-0 right-0 text-center bg-[#f8f8ec] text-black text-lg font-semibold py-2 rounded-b-2xl">
                Philodendron
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
      <div>
        <img src={leaf2} className="xl:w-100 lg:w-70 mr-20 md:w-50 hidden" alt="" />
      </div>
    </div>
  );
};

export default Swipers;
