import React from 'react';
import useAuthUserRole from "../Components/authUserRole/useAuthUserRole";
import Statistis from '../Pages/Statistis';
import MyOrders from '../Pages/MyOrders';
import Spiner from '../Components/Spiner/Spiner';
const IndexTrueRoute = () => {

const {data,isPending} = useAuthUserRole()

if (isPending) return <Spiner></Spiner>;



const role = data?.data?.role



if (role === "admin" || role === "librarian") {
  return <Statistis></Statistis>;
} else {
  return <MyOrders></MyOrders>;
}


    
};

export default IndexTrueRoute;