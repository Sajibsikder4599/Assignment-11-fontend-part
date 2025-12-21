import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from "react-router-dom";
const SucessPayment = () => {

const [searchParams,setSearchParams] = useSearchParams()

const sessionID = searchParams.get("session_id");


const [response,setResponse] = useState(null)  || {}

useEffect(() => {
  const allBook = async () => {
    try {
      const result = await axios.post(
        `${import.meta.env.VITE_URL}/payment-success`,
        { sessionID }
      );
      console.log(result.data); 
     setResponse(result.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (sessionID) {
    allBook(); 
  }
}, [sessionID]);

console.log(response)


    return (
      <div className="w-10/12 mx-auto  my-10">
        <div className="text-center ">
          <h1
            className="text-5xl cursor-pointer pb-5  bg-gradient-to-r text-transparent
                     from-indigo-500 via-purple-500 to-pink-500  bg-clip-text  font-bold"
          >
            Your Payment Successfully Done
          </h1>

          <div>
            <p className="text-emerald-400 text-2xl">
              TanxID :{response?.TransactionID}
            </p>
            <p className="text-emerald-400 text-2xl">
              OrderID : {response?.orderID}
            </p>
          </div>
        </div>
      </div>
    );
};

export default SucessPayment;