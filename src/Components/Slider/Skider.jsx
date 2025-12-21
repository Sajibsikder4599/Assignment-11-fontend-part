
import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import logo from "../../assets/png-clipart-computer-icons-avatar-icon-design-avatar-heroes-computer-wallpaper-thumbnail.png"
import Slider1 from "../../assets/Gemini_Generated_Image_xfrr21xfrr21xfrr - Copy.png"
import Slider2 from "../../assets/Gemini_Generated_Image_dlk1uldlk1uldlk1.png";
import Slider3 from "../../assets/Gemini_Generated_Image_xgilgwxgilgwxgil.png";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import "./styles.css";

import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { NavLink } from "react-router";

const Skider = () => {

 const progressCircle = useRef(null);
 const progressContent = useRef(null);
const onAutoplayTimeLeft = (s, time, progress) => {
  
  if (progressCircle.current) {
    progressCircle.current.style.setProperty("--progress", 1 - progress);
  }
  if (progressContent.current) {
    progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
  }
};

     return (
       <div className="w-full ">
         <Swiper
           spaceBetween={30}
           centeredSlides={true}
           autoplay={{
             delay: 2500,
             disableOnInteraction: false,
             waitForTransition: true,
           }}
           pagination={{
             clickable: true,
           }}
           navigation={true}
           modules={[Autoplay, Pagination, Navigation]}
           onAutoplayTimeLeft={onAutoplayTimeLeft}
           className="mySwiper h-[500px] bg-gradient-to-r from-indigo-200 from-10% via-sky-200 via-30% to-emerald-200 to-90% "
         >
           <SwiperSlide>
             <div className="flex px-12 py-5 h-full">
               <div className="flex flex-col items-center justify-center">
                 <h3 className="text-white font-bold text-2xl py-2">
                   Embark on a Epic Quest
                 </h3>
                 <p className="my-5 w-full text-center">
                   "Step into worlds beyond imagination. From ancient mysteries
                   to magical realms, discover tales of bravery and wonder that
                   will keep you turning pages all night long. Your journey
                   begins here!"
                 </p>
                 <NavLink
                   to="/books"
                   className="btn px-7 text-xl buttion-style "
                 >
                   All Books
                 </NavLink>
               </div>
               <div>
                 <img src={Slider1} alt="" />
               </div>
             </div>
           </SwiperSlide>

           <SwiperSlide>
             <div className="flex px-12 py-5 h-full">
               <div className="flex flex-col items-center justify-center">
                 <h3 className="text-white font-bold text-2xl py-2">
                   Timeless Tales of the Heart
                 </h3>
                 <p className="my-5 w-full">
                   "Lose yourself in the beauty of classic literature and
                   soulful romances. Discover stories that have touched hearts
                   for generations."
                 </p>
                 <NavLink
                   to="/books"
                   className="btn px-7 text-xl buttion-style "
                 >
                   All Books
                 </NavLink>
               </div>
               <div>
                 <img src={Slider2} alt="" />
               </div>
             </div>
           </SwiperSlide>
           <SwiperSlide>
             <div className="flex px-12 py-5 h-full">
               <div className="flex flex-col items-center justify-center">
                 <h3 className="text-white font-bold text-2xl py-2">
                   Fuel Your Curiosity
                 </h3>
                 <p className="my-5 w-full">
                   "Expand your horizons with our selection of biographies,
                   history, and self-growth books. Knowledge is the ultimate
                   power—start building yours."
                 </p>
                 <NavLink
                   to="/books"
                   className="btn px-7 text-xl buttion-style "
                 >
                   All Books
                 </NavLink>
               </div>
               <div>
                 <img src={Slider3} alt="" />
               </div>
             </div>
           </SwiperSlide>

           <div className="autoplay-progress" slot="container-end">
             <svg viewBox="0 0 48 48" ref={progressCircle}>
               {/* <circle cx="24" cy="24" r="20"></circle> */}
             </svg>
             <span ref={progressContent}></span>
           </div>
         </Swiper>
       </div>
     );
};

export default Skider;