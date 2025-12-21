import React, { useEffect, useState } from 'react';
import useAuth from "../Components/useAuth/useAuth";
import axios from 'axios';


const Invoices = () => {

 const { user } = useAuth();

 const [allMyInvoice, setAllMyInvoive] = useState();
//  const [modfy, setModify] = useState(true);
 useEffect(() => {
   const allBook = async () => {
     const result = await axios(
       `${import.meta.env.VITE_URL}/all-invoice/${user?.email}`
     );

    //  const filter = result?.data.filter(
    //    (order) => order.userEmail == user?.email
    //  );
    //  console.log(filter);

     setAllMyInvoive(result.data);
     // setModify(!modfy);
   };

   allBook();
 }, [user?.email]);


console.log(allMyInvoice)

     return (
       <div className="w-10/12 mx-auto mt-10">
         <div className="text-center ">
           <h1 className="text-5xl cursor-pointer pb-5  text-gradiant  font-bold">
             Payments
           </h1>
         </div>

         <div className="overflow-x-auto">
           <table className="table">
             {/* head */}
             <thead>
               <tr>
                 <th>No</th>
                 <th> Book Title </th>
                 <th> Date</th>
                 <th>Amount</th>
               </tr>
             </thead>

             {allMyInvoice?.map((invoice, index) => (
               <tbody>
                 {/* row 1 */}
                 <tr className="bg-base-200">
                   <th>{index + 1}</th>
                   <td>{invoice?.bookName}</td>
                   <td> {invoice?.paymentDate} </td>
                 
                     <td> ${invoice?.price} </td>
                  
                 </tr>
                 {/* row 2 */}
               </tbody>
             ))}
           </table>
         </div>
       </div>
     );
};

export default Invoices;