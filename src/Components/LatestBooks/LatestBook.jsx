
import { AnimatePresence } from "framer-motion";
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router";

import image from "../../assets/Gemini_Generated_Image_xgilgwxgilgwxgil.png"
import axios from "axios";
const LatestBook = () => {

  const [cards, setCards] = useState([]);
  const displayCards = cards?.slice(0, 5);
  const [modfy, setModify] = useState(true);
  useEffect(() => {
    const allBook = async () => {
    
      // const result = await axios(
      //   `https://bookcurrier-server.vercel.app/all-cards`
      // );

try {
  const res = await axios.get(
    "https://bookcurrier-server.vercel.app/all-cards"
  );



const data = res?.data;
const latestData = data?.sort((a, b) => {
  return new Date(b.date) - new Date(a.date);
});

if (latestData) {
  const filter = latestData.filter((publish) => publish.status === "publish");
  setCards(filter);
}





} catch (err) {
  console.log(err.response?.status); 
  console.log(err.message);
}




     
    };

    allBook();
  }, []);



     return (
       <div className="my-10 w-10/12 mx-auto">
         <p className="text-center font-bold text-4xl mb-10">
           Our{" "}
           <strong className="cursor-pointer font-extrabold text-4xl text-gradiant ">
             Latest Books
           </strong>
         </p>
         <AnimatePresence>
           <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
             {displayCards?.map((card, index) => (
               <div
                 initial={{ opacity: 0, y: -50 }}
                 //  animate={{ opacity: 1, y: 0 }}
                 transition={{
                   duration: 0.8,
                   ease: "easeOut",
                   delay: index * 0.2,
                 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, amount: 0.1 }}
                 // className="p-6 bg-indigo-500 text-white rounded-lg"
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
             ))}
           </div>
         </AnimatePresence>
       </div>
     );
};

export default LatestBook;