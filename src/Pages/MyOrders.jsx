import React from 'react';

const MyOrders = () => {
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
                <th>Status</th>
                <th className='text-center'>Action</th>
              </tr>
            </thead>

            <tbody>
              {/* row 1 */}
              <tr className="bg-base-200">
                <th>1</th>
                <td>fuel your </td>
                <td>12/12/25</td>
                <td>pending</td>
                <td>
                  <button className="btn text-red-500 mr-2 ">cancel</button>
                  <button className="btn text-green-500">Pay Now</button>
                </td>
              </tr>
              {/* row 2 */}
            </tbody>
          </table>
        </div>
      </div>
    );
};

export default MyOrders;