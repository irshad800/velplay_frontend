import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import { useColors } from '../../hooks/useColors';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

// Local banners — no backend needed
const LOCAL_BANNERS = [
  '/velplay%20new_bann/0.webp',
  '/velplay%20new_bann/2.webp',
  '/velplay%20new_bann/3.webp',
  '/velplay%20new_bann/4.webp',
  '/velplay%20new_bann/5.webp',
];

function FrontScrollableCard({ banners = [] }) {
  const COLORS = useColors();

  // Always use local banners
  const slideBanners = LOCAL_BANNERS;

  return (
    <div className="w-full relative group hero-swiper-container rounded-sm sm:rounded md:rounded-md overflow-hidden" style={{ backgroundColor: COLORS.bg }}>
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        loop={slideBanners.length > 1}
        speed={1500}
        parallax={true}
        watchSlidesProgress={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        className="h-[150px] sm:h-[200px] md:h-[280px] lg:h-[350px] xl:h-[410px] w-full"
      >
        {slideBanners.map((src, index) => (
          <SwiperSlide key={index} className="overflow-hidden">
            <div className="relative w-full h-full" data-swiper-parallax="20%">
              <img
                className="w-full h-full object-cover object-center transform transition-transform duration-[6000ms] hover:scale-105"
                src={src}
                alt={`Banner ${index + 1}`}
                loading={index === 0 ? "eager" : "lazy"}
              />
              {/* Premium Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style dangerouslySetInnerHTML={{
        __html: `
        .hero-swiper-container .swiper-pagination-bullet {
          background: #fff !important;
          opacity: 0.3;
          width: 8px;
          height: 8px;
          transition: all 0.3s ease;
        }
        .hero-swiper-container .swiper-pagination-bullet-active {
          background: #FFB000 !important;
          opacity: 1;
          width: 24px !important;
          border-radius: 4px !important;
        }
        .hero-swiper-container .swiper-button-disabled {
          opacity: 0 !important;
          pointer-events: none;
        }
      ` }} />
    </div>
  );
}

export default FrontScrollableCard;

