import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import useAuth from "../Components/useAuth/useAuth";
const Orders = () => {
  const { user } = useAuth();
const {
  register,
  handleSubmit,
  watch,

  formState: { errors },
} = useForm();

const statusValue = watch("status");



const [allMyOrders, setAllMyOrders] = useState([]);
const [modfy, setModify] = useState(true);
useEffect(() => {
  const allBook = async () => {
    const result = await axios(`${import.meta.env.VITE_URL}/all-orders`);

    const filter = result?.data.filter(
      (order) => order.librarianEmail == user?.email
    );
    console.log(filter);

    setAllMyOrders(filter);
    // setModify(!modfy);
  };

  allBook();
}, [statusValue,modfy]);



console.log(allMyOrders)


// const onSubmit = async (data) => {
//   try {
  
//     const status = data.status;
    

// console.log(data, status, statusValue);
//     // const result = await axios.post(
//     //   `${import.meta.env.VITE_URL}/all-books`,
//     //   BookData
//     // );

   

   

//     // Swal.fire({
//     //   position: "top-end",
//     //   icon: "success",
//     //   title: "Add Book Successful",
//     //   showConfirmButton: false,
//     //   timer: 3000,
//     // });
//   } catch (error) {
//     // const errorCode = error.code;
//     // const errorMessage = error.message;
//     // console.log(error);
//     // Swal.fire({
//     //   position: "top-end",
//     //   icon: "error",
//     //   title: "Not success Add Book",
//     //   showConfirmButton: false,
//     //   timer: 3000,
//     // });
//   }
// };


const handleStatusChange = async(value,id) => {

console.log(value,id)


  const result = await axios.patch(
    `${import.meta.env.VITE_URL}/cancel-status-librarian/${id}`,
    {  value }
  );

  console.log(result);
   console.log(id);
  setModify((prev) => !prev);



};


const handleCancle = async (id) => {
  const result = await axios.patch(
    `${import.meta.env.VITE_URL}/cancel-order-librarian/${id}`
  );

  console.log(result);
   console.log(id);
  setModify((prev) => !prev);
};




   return (
     <div className="w-10/12 mx-auto mt-10">
       <div className="text-center ">
         <h1 className="text-5xl cursor-pointer pb-5  text-gradiant  font-bold">
           All Orders
         </h1>
       </div>

       <div className="overflow-x-auto">
         <table className="table">
           {/* head */}
           <thead>
             <tr>
               <th>No</th>
               <th> Book Title </th>
               <th> Status</th>
               <td> Action </td>
             </tr>
           </thead>

           {allMyOrders?.map((order, index) => (
             <tbody>
               {/* row 1 */}
               <tr className="bg-base-200">
                 <th>{index + 1}</th>
                 <td>{order?.bookName}</td>

                 <td
                   className={` ${
                     order?.status === "Pending"
                       ? "text-yellow-500 font-bold"
                       : "text-red-500  font-bold"
                   }`}
                 >
                   {order?.status}
                 </td>

                 <td>
                   {" "}
                   <fieldset className="fieldset">
                     <select
                       defaultValue=""
                       className="select select-error"
                       {...register("status", {
                         onChange: (e) =>
                           handleStatusChange(e.target.value, order?._id),
                       })}
                     >
                       <option disabled={true} value="">
                         Pick a Status
                       </option>

                       <option value="Pending">Pending</option>
                       <option value="shipped">shipped</option>
                       <option value="delivered">delivered</option>
                     </select>

                     <button
                       onClick={() => handleCancle(order?._id)}
                       className="btn text-red-400"
                     >
                       cancel
                     </button>
                   </fieldset>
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

export default Orders;