import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import useAuth from "../Components/useAuth/useAuth";

const MyOrders = () => {


  const {user} = useAuth()
const navigate = useNavigate()


  const [allMyOrders, setAllMyOrders] = useState([]);
  const [modfy, setModify] = useState(true);
  useEffect(() => {
    const allBook = async () => {
      const result = await axios(`${import.meta.env.VITE_URL}/all-orders`);

      const filter = result?.data.filter(
        (order) => order.userEmail == user?.email
      );
      console.log(filter);

      setAllMyOrders(filter);
      // setModify(!modfy);
    };

    allBook();
  }, [user?.email,modfy]);


console.log(allMyOrders);


const handlePayment =  async(id) =>{

   const result = await axios.get(`${import.meta.env.VITE_URL}/data-for-payment/${id}`);
console.log(result.data)


const paymentInfo = {
  bookName: result?.data?.bookName,

  bookId: result?.data?.bookId,
  bookPrice: result?.data?.bookPrice,

  userEmail: result?.data?.userEmail,
  userName: result?.data?.userName,

  customerNumber: result?.data?.customerNumber,
};



const sessionResponse = await axios.post(
  `${import.meta.env.VITE_URL}/create-checkout-session`,
  paymentInfo
);

if (sessionResponse?.data?.url) {
  window.location.href = sessionResponse.data.url;
}


}

const handleCancle = async (id) =>{
const result = await axios.patch(`${import.meta.env.VITE_URL}/cancle-order/${id}`);

console.log(result)
setModify((prev) => !prev);
}

    return (
      <div className="w-10/12 mx-auto mt-10">
        <div className="text-center ">
          <h1
            className="text-5xl cursor-pointer pb-5  bg-gradient-to-r text-transparent
                     from-indigo-500 via-purple-500 to-pink-500  bg-clip-text  font-bold"
          >
            My Orders
          </h1>
        </div>

        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>No</th>
                <th> Book Title </th>
                <th>Order Date</th>
                <th>Payment</th>
                <th>Status </th>
                <th className="text-center">Action</th>
              </tr>
            </thead>

            {allMyOrders?.map((order, index) => (
              <tbody>
                {/* row 1 */}
                <tr className="bg-base-200">
                  <th>{index + 1}</th>
                  <td>{order?.bookName} </td>
                  <th>{order?.orderDate}</th>

                  <th
                    className={`${
                      order?.Payment === "Paid"
                        ? "text-emerald-500"
                        : "text-red-500"
                    }`}
                  >
                    {order?.Payment}
                  </th>

                  {/* {order?.status === "canceled" ?
                  
                  } */}

                  <th className="text-yellow-400 text-center">
                    {order?.status === "canceled" ? (
                      <p className="text-red-600 text-bold">Order Canceled </p>
                    ) : (
                      order?.status
                    )}
                  </th>
                  <td>
                    {order?.status === "Pending" && (
                      <button
                        onClick={() => handleCancle(order?.bookId)}
                        className="btn text-red-500 mr-2 mb-1 px-6"
                      >
                        cancel
                      </button>
                    )}
                    {order?.status === "canceled" ||
                    order?.Payment === "Paid" ? (
                      " "
                    ) : (
                      <button
                        onClick={() => handlePayment(order?.bookId)}
                        className="btn text-green-500"
                      >
                        Pay Now
                      </button>
                    )}
                  </td>

                  {/* {order?.status === "canceled" ? (
                    <p className="text-red-500">Order Canceled</p>
                  ) : (
                    <div className="text-center"> </div>
                  )} */}
                </tr>
                {/* row 2 */}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    );
};

export default MyOrders;