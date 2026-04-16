// src/components/HeroSlider.jsx
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { FaArrowDown } from 'react-icons/fa';

const HeroSlider = () => {
  const slides = [
    {
      image: 'https://i.postimg.cc/rprgCp0j/Gemini-Generated-Image-6xvach6xvach6xva.png',
      title: 'إتقان الهندسية',
      subtitle: 'نحول الرؤى إلى واقع ملموس',
      btnText: 'اكتشف خدماتنا',
      btnLink: '#services'
    },
    {
      image: 'https://i.postimg.cc/Xqpgq7b7/122.png',
      title: 'خبرة تمتد لعقود',
      subtitle: 'نبني المستقبل بأيدٍ أمينة',
      btnText: 'تعرف على مشاريعنا',
      btnLink: '#projects'
    }
  ];

  return (
    <div className="relative h-screen w-full" id="home">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }}
        pagination={{ clickable: true, dynamicBullets: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop={true}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-screen w-full">
              <img
                src={slide.image}
                className="absolute inset-0 w-full h-full object-cover"
                alt={slide.title}
              />
              <div className="absolute inset-0 bg-black/50 z-10"></div>
              <div className="absolute inset-0 flex items-center justify-center text-center text-white z-20 px-4">
                <div>
                  <h1 className="text-5xl md:text-7xl font-bold mb-4">{slide.title}</h1>
                  <p className="text-xl md:text-2xl mb-8">{slide.subtitle}</p>
                  <a
                    href={slide.btnLink}
                    className="bg-accent text-primary px-8 py-3 rounded-full font-bold hover:bg-yellow-400 transition shadow-lg inline-block"
                  >
                    {slide.btnText}
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* أزرار التنقل المخصصة */}
      <div className="absolute top-1/2 left-4 transform -translate-y-1/2 z-30 cursor-pointer swiper-button-prev !text-white !w-10 !h-10 !bg-black/30 rounded-full !flex items-center justify-center hover:!bg-black/50 transition"></div>
      <div className="absolute top-1/2 right-4 transform -translate-y-1/2 z-30 cursor-pointer swiper-button-next !text-white !w-10 !h-10 !bg-black/30 rounded-full !flex items-center justify-center hover:!bg-black/50 transition"></div>

      {/* سهم التمرير للأسفل */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 animate-bounce">
        <a href="#services" className="text-white text-3xl">
          <FaArrowDown />
        </a>
      </div>
    </div>
  );
};

export default HeroSlider;