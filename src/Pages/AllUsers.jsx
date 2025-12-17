import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import useAuth from '../Components/useAuth/useAuth';

const AllUsers = () => {
const {user} =   useAuth()

  const [allMyUser, setAllMyUser] = useState([]);
  const [modfy, setModify] = useState(true);
  useEffect(() => {
    const allBook = async () => {
      if (!user?.email) return;
      const result = await axios(
        `${import.meta.env.VITE_URL}/all-users/${user?.email}`
      );

      setAllMyUser(result?.data);
    };

    allBook();
  }, [user?.email, modfy]);

console.log(allMyUser)


const makeAdmin =async(id)=>{

   try{
    const result = await axios.patch(
     `${import.meta.env.VITE_URL}/updateUserRole/${id}`
   );

if (result.data.modifiedCount > 0) {
 
  setModify(!modfy);


}




console.log(result)

   }catch(error){
    console.log(error)
   }
}



const makeLibarian = async (id) => {
  try {
    const result = await axios.patch(
      `${import.meta.env.VITE_URL}/updateUserLibarin/${id}`
    );

   if (result.data.modifiedCount > 0) {
     setModify(!modfy);

    
   }


    console.log(result);
  } catch (error) {
    console.log(error);
  }
};





     return (
       <div className="w-10/12 mx-auto mt-10">
         <div className="text-center ">
           <h1 className="text-5xl cursor-pointer pb-5  text-gradiant  bg-clip-text  font-bold">
             All Users
           </h1>
         </div>

         <div className="overflow-x-auto">
           <table className="table">
             {/* head */}
             <thead>
               <tr>
                 <th>No</th>
                 <th> Name </th>
                 <th> Role </th>
                 <th className="text-center">Action</th>
               </tr>
             </thead>

             {allMyUser?.map((user, index) => (
               <tbody>
                 {/* row 1 */}
                 <tr className="bg-base-200">
                   <th>{index + 1}</th>
                   <td>{user.name} </td>
                   <td>{user.role} </td>
                   {/* "/dashboard/mybooks/edit" */}
                   <td className="text-center">
                     <Link
                       //  to="/dashboard/mybooks/edit"
                       className="btn text-green-500 mr-2"
                       onClick={() => makeAdmin(user._id)}
                     >
                       Make Admin
                     </Link>
                     <Link
                       //  to="/dashboard/mybooks/edit"
                       onClick={() => makeLibarian(user._id)}
                       className="btn text-green-500"
                     >
                       Make Librarian
                     </Link>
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

export default AllUsers;