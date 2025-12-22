import { AnimatePresence } from "framer-motion";

import { Link } from "react-router";


import photo from "../assets/Gemini_Generated_Image_xgilgwxgilgwxgil.png"
import { useEffect, useState } from "react";
import axios from "axios";
import useAuth from "../Components/useAuth/useAuth";
const AllBooks = () => {
  
const {user,loading}  = useAuth()




  const [allMyBooks, setAllMyBooks] = useState([]);
  // const [modfy, setModify] = useState(true);
  useEffect(() => {
    const allBook = async () => {
      const result = await axios(`${import.meta.env.VITE_URL}/all-books`);
console.log(result)
const filter = result?.data.filter(publish=>publish.status ==="publish")

      setAllMyBooks(filter);
      // setModify(!modfy);
    };


    
    allBook();
  },[]);


  



  return (
    <div className="my-10 w-10/12 mx-auto">
      <p className="text-center font-bold text-4xl mb-10">
        Our{" "}
        <strong className="cursor-pointer font-extrabold text-4xl text-gradiant ">
          All Books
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
          {allMyBooks?.map((book) => (
            <div className="card bg-base-100 hover:bg-gray-300 hover:scale-[1.10] transition-all duration-300  shadow-sm ">
              <figure className="p-5 z-10">
                <img
                  className="w-full  object-cover rounded-t-lg shadow-sm"
                  src={book.bookImage}
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title text-emerald-500  font-extrabold">
                  {book.bookName}
                </h2>
                <h2 className="card-title text-emerald-300 font-bold">
                  price : $ {book.bookPrice}
                </h2>
              </div>

              <Link
                to={`/book-details/${book._id}`}
                className="btn outline-0 cursor-pointer buttion-style "
              >
                {" "}
                Go to Details
              </Link>
            </div>
          ))}
        </div>
      </AnimatePresence>
    </div>
  );
};

export default AllBooks;
