"use clinet"
import { Pagination, Navigation } from "swiper/modules";
import { SwiperSlide, Swiper } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export interface Media {
  media_type: string;
  url: string;
}

export default function MediaSwiper({medium}: {medium: Media[]}) {
  return (
    <Swiper
      className="w-full h-full rounded-xl"
      modules={[Navigation, Pagination]}
      navigation={{
        prevEl: ".prev-button",
        nextEl: ".next-button",
      }}
      pagination={{
        clickable: true,
      }}
      loop
      touchStartPreventDefault={false}
    >
      {medium.map((item, i) => {
        const isVideo = item.media_type.startsWith("video/");
        return (
          <SwiperSlide key={i}>
            {isVideo ? (
              <video src={item.url} autoPlay muted loop className="h-full w-full object-contain" />
            ) : (
              <img src={item.url} alt="" draggable={false} className="h-full w-full object-contain" />
            )}
          </SwiperSlide>
        )
      })}

      <button
        className="
          prev-button
          absolute
          left-2
          top-1/2
          z-10
          flex
          h-10
          w-10
          -translate-y-1/2
          items-center
          justify-center
          rounded-full
          bg-black/50
          text-white
          backdrop-blur
        "
      >
        ←
      </button>

      <button
        className="
          next-button
          absolute
          right-2
          top-1/2
          z-10
          flex
          h-10
          w-10
          -translate-y-1/2
          items-center
          justify-center
          rounded-full
          bg-black/50
          text-white
          backdrop-blur
        "
      >
        →
      </button>
    </Swiper>
  )
}