import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation, Autoplay } from 'swiper/modules';
import { FaDraftingCompass, FaHardHat, FaClipboardList, FaChartLine } from 'react-icons/fa';

const Services = () => {
  const servicesList = [
    {
      icon: <FaDraftingCompass className="text-5xl text-accent mb-4 group-hover:scale-110 transition duration-300" />,
      title: 'التصميم الهندسي',
      desc: 'تصاميم معمارية وإنشائية باستخدام أحدث البرامج (Revit, AutoCAD, ETABS).'
    },
    {
      icon: <FaHardHat className="text-5xl text-accent mb-4 group-hover:scale-110 transition duration-300" />,
      title: 'الإشراف على التنفيذ',
      desc: 'متابعة دقيقة للمشاريع لضمان الجودة والالتزام بالجداول الزمنية.'
    },
    {
      icon: <FaClipboardList className="text-5xl text-accent mb-4 group-hover:scale-110 transition duration-300" />,
      title: 'إدارة المشاريع',
      desc: 'خطط تنفيذية، عقود، وتقييم مخاطر لضمان نجاح مشروعك.'
    },
    {
      icon: <FaChartLine className="text-5xl text-accent mb-4 group-hover:scale-110 transition duration-300" />,
      title: 'الدراسات والاستشارات',
      desc: 'دراسات جدوى، تقييمات فنية، واستشارات متخصصة.'
    }
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-100 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary inline-block relative">
            خدماتنا الهندسية
            <span className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-accent rounded-full"></span>
          </h2>
          <p className="text-gray-600 mt-8 max-w-2xl mx-auto text-lg">
            نقدم حلولاً متكاملة تغطي جميع مراحل المشروع من الفكرة إلى التسليم.
          </p>
        </div>

        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          loop={true}                    // ✅ تفعيل الحلقة اللانهائية
          loopAdditionalSlides={2}       // ✅ نسخ احتياطية لضمان السلاسة
          slidesPerView={3}              // ✅ عرض 3 بطاقات دائمًا
          spaceBetween={30}
          coverflowEffect={{
            rotate: 15,
            stretch: 0,
            depth: 100,
            modifier: 1.8,
            slideShadows: false,
          }}
          pagination={{ clickable: true, dynamicBullets: true }}
          navigation={{
            nextEl: '.services-button-next',
            prevEl: '.services-button-prev',
          }}
          modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
          className="services-swiper pb-16"
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 30 },
            1024: { slidesPerView: 3, spaceBetween: 40 },
          }}
        >
          {servicesList.map((service, index) => (
            <SwiperSlide key={index}>
              <div className="group bg-white rounded-3xl shadow-xl p-8 text-center h-auto min-h-[380px] flex flex-col justify-center items-center transition-all duration-500 hover:shadow-2xl hover:-translate-y-4 hover:bg-primary border border-gray-100">
                <div className="mb-6 transition-all duration-300 group-hover:scale-110">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-secondary group-hover:text-white mb-4 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-100 leading-relaxed transition-colors duration-300">
                  {service.desc}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* أزرار التنقل المخصصة */}
        <div className="flex justify-center gap-6 mt-8">
          <button className="services-button-prev w-12 h-12 rounded-full bg-white shadow-md hover:bg-primary hover:text-white transition-all duration-300 flex items-center justify-center text-primary text-2xl focus:outline-none">
            ❮
          </button>
          <button className="services-button-next w-12 h-12 rounded-full bg-white shadow-md hover:bg-primary hover:text-white transition-all duration-300 flex items-center justify-center text-primary text-2xl focus:outline-none">
            ❯
          </button>
        </div>
      </div>

      <style>{`
        .services-swiper .swiper-pagination-bullet {
          background: #cbd5e1;
          width: 10px;
          height: 10px;
          transition: all 0.3s;
        }
        .services-swiper .swiper-pagination-bullet-active {
          background: #eab308;
          width: 24px;
          border-radius: 10px;
        }
        .services-swiper .swiper-slide {
          height: auto;
        }
      `}</style>
    </section>
  );
};

export default Services;