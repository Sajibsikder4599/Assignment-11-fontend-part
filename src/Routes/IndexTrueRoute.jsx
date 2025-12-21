import React from 'react';
import useAuthUserRole from "../Components/authUserRole/useAuthUserRole";
import Statistis from '../Pages/Statistis';
import MyOrders from '../Pages/MyOrders';
const IndexTrueRoute = () => {

const {data,isPending} = useAuthUserRole()

if (isPending) return <p>loading..</p>;



const role = data?.data?.role



if (role === "admin" || role === "librarian") {
  return <Statistis></Statistis>;
} else {
  return <MyOrders></MyOrders>;
}


    
};

export default IndexTrueRoute;