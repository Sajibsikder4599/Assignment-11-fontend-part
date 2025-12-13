
import { AnimatePresence } from "framer-motion";
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router";

import image from "../../assets/Gemini_Generated_Image_xgilgwxgilgwxgil.png"
const LatestBook = () => {
     return (
       <div className="my-10 w-10/12 mx-auto">
         <p className="text-center font-bold text-4xl mb-10">
           Our{" "}
           <strong className="cursor-pointer font-extrabold text-4xl text-gradiant ">
            Latest Books
           </strong>
         </p>
         <AnimatePresence>
           <div
             initial={{ opacity: 0, y: -50 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, ease: "easeOut" }}
             // className="p-6 bg-indigo-500 text-white rounded-lg"
             className="grid grid-cols-1 sm:grid-cols-3 gap-8"
           >
             <div className="card bg-base-100 hover:bg-gray-300 hover:scale-[1.10] transition-all duration-300  shadow-sm ">
               <figure className="p-5">
                 {" "}
                 <img src={image} />{" "}
               </figure>
               <div className="card-body">
                 <h2 className="card-title text-emerald-500  font-extrabold">
                   Fuel Your Curisity
                   {/* {singleData.Service_Name} */}
                 </h2>
                 <h2 className="card-title text-pink-400 font-bold"></h2>
               </div>

               <Link
                 //  to={`/details/${singleData._id}`}
                 className="btn border-0 cursor-pointer text-white font-medium text-xl bg-gradient-to-r from-indigo-500 from-10% via-sky-500 via-30% to-emerald-500 to-90% hover:opacity-90 transition-all"
               >
                 {" "}
                 Go to Details
               </Link>
             </div>
           </div>
         </AnimatePresence>
       </div>
     );
};

export default LatestBook;