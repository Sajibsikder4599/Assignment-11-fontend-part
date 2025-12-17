import React, { useEffect, useState } from 'react';

import logo from "../assets/Gemini_Generated_Image_jm2j7tjm2j7tjm2j.png"
import { Link } from 'react-router';
import axios, { all } from 'axios';



const MyBooks = () => {


  const [allMyBooks, setAllMyBooks] = useState([])
  const [modfy,setModify] = useState([]);
useEffect(()=>{

const allBook = async()=>{
const result = await axios(`${import.meta.env.VITE_URL}/all-books`);

setAllMyBooks(result?.data);
}

allBook()

},[modfy])


const handleUnPublish= async(id)=>{
console.log("click",id);
const result = await axios.patch(`${import.meta.env.VITE_URL}/unpublish/${id}`);

console.log(result?.data?.modifiedCount);
setModify(result?.data?.modifiedCount);
}







     return (
       <div className="w-10/12 mx-auto mt-10">
         <div className="text-center ">
           <h1
             className="text-5xl cursor-pointer pb-5  bg-gradient-to-r text-transparent
                     from-indigo-500 via-purple-500 to-pink-500  bg-clip-text  font-bold"
           >
             My Books
           </h1>
         </div>

         <div className="overflow-x-auto">
           <table className="table">
             {/* head */}
             <thead>
               <tr>
                 <th>No</th>
                 <th> Book Title </th>
                 <th>image</th>

                 <th className="text-center">Action</th>
               </tr>
             </thead>

             {allMyBooks?.map((book, index) => (
               <tbody>
                 <tr className="bg-base-200">
                   <th>{index + 1}</th>
                   <td>{book.bookName} </td>
                   <td className="w-15 h-15">
                     <img src={book.bookImage} alt="" />
                   </td>
                   {/* "/dashboard/mybooks/edit" */}
                   <td className="text-center">
                     {book.status === "publish" ? (
                       <button
                         onClick={()=>handleUnPublish(book._id)}
                         className={`btn text-red-500 mr-2 `}
                       >
                         Unpublish
                       </button>
                     ) : (
                       ""
                     )}
                     <Link
                       to={`/dashboard/mybooks/${book._id}`}
                       className="btn text-green-500"
                     >
                       Edit{" "}
                     </Link>
                   </td>
                 </tr>
               </tbody>
             ))}
           </table>
         </div>
       </div>
     );
};

export default MyBooks;

 
               {/* row 2 */}