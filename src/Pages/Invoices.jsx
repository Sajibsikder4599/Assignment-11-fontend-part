import React from 'react';

const Invoices = () => {
     return (
       <div className="w-10/12 mx-auto mt-10">
         <div className="text-center ">
           <h1
             className="text-5xl cursor-pointer pb-5  text-gradiant  font-bold"
           >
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

             <tbody>
               {/* row 1 */}
               <tr className="bg-base-200">
                 <th>1</th>
                 <td>fuel your </td>
                 <td>12/12/25</td>
                 <td>$12</td>
                
               </tr>
               {/* row 2 */}
             </tbody>
           </table>
         </div>
       </div>
     );
};

export default Invoices;