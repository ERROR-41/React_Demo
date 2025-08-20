import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, Zoom, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const CarouserSlide = () => {
  return (
    <div className="md:h-[65vh] h-[40vh] text-center">
      <Swiper
        modules={[Navigation, Pagination, A11y, Autoplay, Zoom]}
        spaceBetween={20}
        slidesPerView={1}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        className="h-full rounded-md md:rounded-2xl  transition ease-in-out"
        navigation
        loop={true}
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        zoom={true}
        speed={700}
        // onSlideChange={() => console.log("Slide changed")}
        // onSwiper={(swiper) => console.log(swiper)}
      >
        <div className="overflow-hidden h-65">
          <SwiperSlide>
            <div className="swiper-zoom-container ">
              <img
                src="/src/assets/img1.jpg"
                alt="Premium Slide 2"
                className="rounded-md md:rounded-2xl h-[65vh] w-full object-cover object-center transition-transform duration-500 ease-in-out hover:scale-110"
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="swiper-zoom-container">
              <img
                src="/src/assets/img2.jpg"
                alt="Premium Slide 2"
                className="rounded-md md:rounded-2xl h-[65vh] w-full object-cover "
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="swiper-zoom-container">
              <img
                src="/src/assets/img3.jpg"
                alt="Premium Slide 3"
                className="rounded-md md:rounded-2xl  h-[65vh]   w-full object-cover"
              />
            </div>
          </SwiperSlide>
        </div>
      </Swiper>
    </div>
  );
};

export default CarouserSlide;
