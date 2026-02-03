import React from "react";
("use client");

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectCards } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-cards";
import { NavLink } from "react-router";

const HeroSwiper = () => {
  return (
    <div className="flex justify-center items-center xl:p-10 p-5 h-full">
      <Swiper
        modules={[Pagination]}
        pagination={{ clickable: true }}
        loop={true}
        spaceBetween={30}
        slidesPerView={1}
        grabCursor={true}
        className="sm:h-full"
      >
        <SwiperSlide>
          <div className="h-[35vh] lg:my-20 md:my-5 xl:my-2 my-0 sm:text-start text-center">
            <div className="lg:text-2xl md:text-xl sm:text-base text-sm  font-bold">Let's Bring</div>
            <div className="lg:text-7xl md:text-5xl sm:text-3xl text-2xl font-bold lg:py-5 py-0">A New Friend Home</div>
            <div className="lg:py-5 sm:py-2 py-0">
              Tree Shop is a modern online platform dedicated to indoor and
              outdoor plants, offering a wide variety of trees, shrubs, and
              decorative plants for homes, offices, and gardens. The website is
              designed with user-friendly navigation, making it easy for plant
              enthusiasts to browse, learn about, and purchase plants.
            </div>
            <NavLink to="/plants"><button className="btn bg-[#176b39] hover:bg-[#4ec06e] hover:text-[#f8f8ec] text-[#f8f8ec] xl:mt-20 lg:mt-10 mt-3">
              Shop Now
            </button></NavLink>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="h-[35vh] lg:my-20 md:my-5 xl:my-2 my-1 sm:text-start text-center">
            <div className="md:text-4xl text-2xl font-bold">First Oder Get</div>
            <div className="md:text-9xl text-8xl font-extrabold py-5 lg:pb-30 sm:pb-20 pb-5">70% of</div>
            <NavLink to="/plants"><button className="btn bg-[#176b39] hover:bg-[#4ec06e] hover:text-[#f8f8ec] text-[#f8f8ec] ">
              Shop Now
            </button></NavLink>
          </div>
        </SwiperSlide>

      </Swiper>
    </div>
  );
};

export default HeroSwiper;
