import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';

const ManageBooks = () => {




  const [allMyBooks, setAllMyBooks] = useState([]);
  const [modfy, setModify] = useState(true);
  useEffect(() => {
    const allBook = async () => {
      const result = await axios(`${import.meta.env.VITE_URL}/all-books`);

      setAllMyBooks(result?.data);
    };

    allBook();
  }, [modfy]);

console.log(allMyBooks)

  const handleUnPublish = async (id) => {
    console.log("click", id);
    const result = await axios.patch(
      `${import.meta.env.VITE_URL}/publish/${id}`
    );

    console.log(result)
    setModify(!modfy);
  };


 const handlePublish = async(id) =>{
 console.log("click", id);
    const result = await axios.patch(
      `${import.meta.env.VITE_URL}/unpublish/${id}`
    );

    console.log(result)
    setModify(!modfy);
 } 

 const handleDelete = async (id) => {
   console.log("click", id);
   const result = await axios.delete(
     `${import.meta.env.VITE_URL}/delete/${id}`
   );

   console.log(result);
   setModify(!modfy);
 }; 



  return (
    <div className="w-10/12 mx-auto mt-10">
      <div className="text-center ">
        <h1 className="text-5xl cursor-pointer pb-5  text-gradiant  bg-clip-text  font-bold">
          Manage All Books
        </h1>
      </div>

      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>No</th>
              <th> Name </th>
              <th> Status </th>
              <th className="text-center">Action</th>
            </tr>
          </thead>
          {allMyBooks?.map((book, index) => (
            <tbody>
              {/* row 1 */}
              <tr className="bg-base-200">
                <th>{index + 1}</th>
                <td>{book?.bookName}</td>
                <td>
                  {book?.status === "publish" ? (
                    <button
                      onClick={()=>handlePublish(book._id)}
                      className="btn text-green-500 "
                    >
                      UnPublish
                    </button>
                  ) : (
                    <button
                      onClick={() => handleUnPublish(book._id)}
                      className="btn text-green-500 "
                    >
                      Publish
                    </button>
                  )}
                </td>
                {/* "/dashboard/mybooks/edit" */}
                <td className="text-center">
                  <button 
                  
                  onClick={()=>handleDelete(book._id)}
                  className="btn text-red-500 ">Delete</button>
                </td>
              </tr>
              {/* row 2 */}
            </tbody>
          ))}
        </table>
      </div>
    </div>
  );
};

export default ManageBooks;