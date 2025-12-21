import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

// import "./styles.css";

// import required modules
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";

export default function Testimonial() {
  return (
    <div className="py-8">
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
        loop={true}
        autoplay={{
          delay: 1000,
          disableOnInteraction: false,
          stopOnLastSlide: false,
        }}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: false,
        }}
        pagination={{ clickable: true }}
        modules={[Autoplay, EffectCoverflow, Pagination]}
        className="mySwiper sm:w-10/12 w-10/12  h-[500px] mx-auto py-8"
        breakpoints={{
          0: {
            slidesPerView: 1, // Mobile: ekta ekta kore slide
          },
          640: {
            slidesPerView: 2, // Tablet: 2 ta slide
          },
          1024: {
            slidesPerView: 3, // Desktop: 3 ta slide
          },
        }}
      >
        <SwiperSlide>
          {/* <img
            className="w-full h-full object-cover rounded-lg"
            src="https://swiperjs.com/demos/images/nature-1.jpg"
          /> */}

          <div className="card bg-gray-100 p-5 shadow-sm my-10">
            <figure>
              <div className=" w-50 h-50">
                <img
                  className="w-full  rounded-full"
                  src="https://i.ibb.co.com/zhymQXT0/Gemini-Generated-Image-g8das5g8das5g8da.png"
                  alt=""
                />
              </div>
            </figure>
            <div className="card-body  flex justify-center items-center">
              <h2 className="card-title text-center text-emerald-500">
                Mrs Smith
              </h2>
            </div>

            <div>
              <p className="text-emerald-300 px-5 text-center pb-5">
                "Books arrived in perfect condition."
              </p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          {/* <img
            className="w-full h-full object-cover rounded-lg"
            src="https://swiperjs.com/demos/images/nature-1.jpg"
          /> */}

          <div className="card bg-gray-100 p-5 shadow-sm my-10">
            <figure>
              <div className=" w-50 h-50">
                <img
                  className="w-full  rounded-full"
                  src="https://i.ibb.co.com/Jw5ZWm5b/Gemini-Generated-Image-1kmf1k1kmf1k1kmf.png"
                  alt=""
                />
              </div>
            </figure>
            <div className="card-body  flex justify-center items-center">
              <h2 className="card-title text-center text-emerald-500">
                Sarah Ahmed
              </h2>
            </div>

            <div>
              <p className="text-emerald-300 px-5 text-center pb-5">
                "Local & Reliable: May life be so much easier! Finding a
                reliable plumber was a breeze with HomeHero. Highly recommend
                their service!"
              </p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          {/* <img
            className="w-full h-full object-cover rounded-lg"
            src="https://swiperjs.com/demos/images/nature-1.jpg"
          /> */}

          <div className="card bg-gray-100 p-5 shadow-sm my-10">
            <figure>
              <div className=" w-50 h-50">
                <img
                  className="w-full  rounded-full"
                  src="https://i.ibb.co.com/4wdt4fQN/Gemini-Generated-Image-bffxx7bffxx7bffx.png"
                  alt=""
                />
              </div>
            </figure>
            <div className="card-body  flex justify-center items-center">
              <h2 className="card-title text-center text-emerald-500">
                Rafiul Islam
              </h2>
            </div>

            <div>
              <p className="text-emerald-300 px-5 text-center pb-5">
                "Easy to order, very reliable
              </p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          {/* <img
            className="w-full h-full object-cover rounded-lg"
            src="https://swiperjs.com/demos/images/nature-1.jpg"
          /> */}

          <div className="card  p-5 shadow-sm my-10">
            <figure>
              <div className=" w-50 h-50">
                <img
                  className="w-full  rounded-full"
                  src="https://i.ibb.co.com/Lyw5zLz/Gemini-Generated-Image-iall84iall84iall.png"
                  alt=""
                />
              </div>
            </figure>
            <div className="card-body  flex justify-center items-center">
              <h2 className="card-title text-center text-emerald-500">
                Hasif Ahmed
              </h2>
            </div>

            <div>
              <p className="text-emerald-300 px-5 text-center pb-5">
                "The delivery was super fast and the packaging was excellent.
                Highly recommended!"
              </p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          {/* <img
            className="w-full h-full object-cover rounded-lg"
            src="https://swiperjs.com/demos/images/nature-1.jpg"
          /> */}

          <div className="card bg-gray-100 p-5 shadow-sm my-10">
            <figure>
              <div className=" w-50 h-50 ">
                <img
                  className="w-full  rounded-full"
                  src="https://i.ibb.co.com/qMYWLnmw/Gemini-Generated-Image-ihnxenihnxenihnx.png"
                  alt=""
                />
              </div>
            </figure>
            <div className="card-body  flex justify-center items-center">
              <h2 className="card-title text-center text-emerald-500">
                Abusaleh
              </h2>
            </div>

            <div>
              <p className="text-emerald-300 px-5 text-center pb-5">
                "I love how easy it is to order books. The service is reliable
                and trustworthy."
              </p>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

// export default Testimonial
