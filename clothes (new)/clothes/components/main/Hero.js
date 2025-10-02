'use client';
import {Swiper , SwiperSlide} from 'swiper/react';

import "swiper/css";
import 'swiper/css/pagination';
import 'swiper/css/navigation';


import{ Navigation , Pagination , Autoplay} from  'swiper/modules';
import Image from 'next/image';
import { LeftIcon, RightIcon } from '@/icons/Icons';
import { useEffect, useRef } from 'react';

export default function Hero({herobanners}) {
    const banners = herobanners.flat()
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const swiperRef = useRef(null);
    

  useEffect(() => {
    if (
      swiperRef.current &&
      prevRef.current &&
      nextRef.current &&
      swiperRef.current.params.navigation
    ) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);


  return (
    <div className="relative w-full h-50 lg:h-80  group z-0  ">
    <Swiper

        spaceBetween = {0}
        slidesPerView={1}
        pagination = {{clickable : true}}
        scrollbar = {{draggable : true}}
        className = 'max-w-370 h-50  lg:h-80  -z-0 '
        loop = {true}
        modules = {[Pagination , Navigation , Autoplay]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
          autoplay={{
              delay: 5000, 
            disableOnInteraction: false, 
          }}


    >

         {banners.map(banner =>(
          <SwiperSlide>
            <Image key={banner.id} draggable={false}  src={`http://localhost:8000/storage/images/background/${banner.image}`}  alt={banner.image}  fill priority className="object-cover" />
          </SwiperSlide>
         ))}
        


   
        
    </Swiper>
        {/* navigation */}
        <div className="hidden group-hover:flex  items-center gap-2 z-10  right-3 bottom-6 absolute  dark:text-black">
              <button ref={prevRef}  className="flex items-center justify-center bg-gray-400 hover:bg-gray-300  rounded-full  w-8 h-8 "><RightIcon/></button>
              <button ref={nextRef}  className="flex items-center justify-center bg-gray-400 hover:bg-gray-300 rounded-full w-8 h-8 "><LeftIcon/></button>
        </div>
        
    </div>
  );
}
