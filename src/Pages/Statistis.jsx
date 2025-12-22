import axios from "axios";
import React, { useEffect, useState } from "react";
import { IoMdMenu } from "react-icons/io";
import {
  BarChart,
  Bar,
  AreaChart,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Area,
  LineChart,
  Line,
} from "recharts";

const Statistis = () => {
  // const data = [
  //   { name: "Jan", uv: 400 },
  //   { name: "Feb", uv: 300 },
  //   { name: "Mar", uv: 500 },
  // ];

  const data = [
    {
      name: "Page A",
      uv: 4000,
      pv: 2400,
      amt: 2400,
    },
    {
      name: "Page B",
      uv: 3000,
      pv: 1398,
      amt: 2210,
    },
    {
      name: "Page C",
      uv: 2000,
      pv: 9800,
      amt: 2290,
    },
    {
      name: "Page D",
      uv: 2780,
      pv: 3908,
      amt: 2000,
    },
    {
      name: "Page E",
      uv: 1890,
      pv: 4800,
      amt: 2181,
    },
    {
      name: "Page F",
      uv: 2390,
      pv: 3800,
      amt: 2500,
    },
    {
      name: "Page G",
      uv: 3490,
      pv: 4300,
      amt: 2100,
    },
  ];

  const lastMonthRevenue = [
    { week: "Week 1", total: 12500 },
    { week: "Week 2", total: 18400 },
    { week: "Week 3", total: 15600 },
    { week: "Week 4", total: 22000 },
  ];

  const lastWeekData = [
    { day: "Sat", orders: 45 },
    { day: "Sun", orders: 52 },
    { day: "Mon", orders: 38 },
    { day: "Tue", orders: 65 },
    { day: "Wed", orders: 48 },
    { day: "Thu", orders: 70 },
    { day: "Fri", orders: 40 },
  ];

 const [orders, setOrders] = useState([]);
 const [lastWeekOrders, setLastWeekOrders] = useState([]);
  useEffect(() => {

    
    const allBook = async () => {
      const result = await axios(`${import.meta.env.VITE_URL}/all-orders`);
      setOrders(result.data);

      console.log(result.data)

    const today = new Date();
    const savenDaysAgo = new Date();
    savenDaysAgo.setDate(today.getDate() - 7);


    const filtered = result?.data?.filter(order=>{
      const orderDate = new Date(order.orderDate);

const orderDay = new Date(orderDate.toDateString());
const startDay = new Date(savenDaysAgo.toDateString());
const endDay = new Date(today.toDateString());

return orderDay >= savenDaysAgo && orderDay <= endDay;
      // return orderDay >= savenDaysAgo && orderDay <= endDay;
      
    })

setLastWeekOrders(filtered);




      // setAllMyOrders(filter);
      // setModify(!modfy);
    };

    allBook();
  }, []);



// total order ber korar jonoo...
const countByDate = {}

const revenew = {}
lastWeekOrders.forEach(order => {
  const day = new Date(order.orderDate).toLocaleDateString();
  if(countByDate[day]){
    countByDate[day] += 1;

  }else{
    countByDate[day] = 1;
  }

if(revenew[day]){
  revenew[day] += Number(order.bookPrice);
}else{
    revenew[day] = Number(order.bookPrice);
}


});




// revenew
var totalRevenw = 0;


const reveKey = Object.keys(revenew);
const reveValues = Object.values(revenew);

const myRevenew = reveKey.map((label, index) => {
  const value = Number(reveValues[index]); 
  totalRevenw += value;
return {
      day: label,          
    totalAmount: totalRevenw,
    amount : value,

  }
});

console.log(totalRevenw);

// /jjj
const labels = Object.keys(countByDate);
 const values = Object.values(countByDate);

let total = 0;


const myData = labels.map((label,index)=>{

  total += values[index]; 
 return { date: label, count: values[index]};

});



// const myRevenew = labels.map((label, index) => {
//   total += values[index];
//   return { date: label, count: values[index] };
// });


console.log("last Week",lastWeekOrders)


  return (
    <div className="w-11/12 mx-auto">
      <div className="mt-10">
        <div>
          <h1 className="text-gradiant font-bold my-2 text-center text-2xl">
            Last Week Orders
          </h1>

          <div>
            <LineChart
              style={{
                width: "100%",
                maxWidth: "700px",
                height: "100%",
                maxHeight: "65vh",
                aspectRatio: 1.618,
              }}
              responsive
              data={myData}
              margin={{
                top: 5,
                right: 0,
                left: 0,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis width="auto" />
              <Tooltip />
              {/* <Legend /> */}
              <Line
                type="monotone"
                dataKey="count"
                stroke="#8884d8"
                activeDot={{ r: 8 }}
              />
              {/* <Line type="monotone" dataKey="uv" stroke="#82ca9d" /> */}
            </LineChart>
            <h1 className="text-2xl text-emerald-500 ">
              Total Orders : {total}
            </h1>
          </div>
        </div>
        <div>
          <div
            style={{ width: "100%", maxWidth: "700px", height: "300px" }}
            className="mt-10"
          >
            <h2 className="text-center text-2xl py-5 bg-emerald-500 my-5">
              Total Reveneu Last week by "$"
              <p></p>
            </h2>

            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={myRevenew}
                margin={{
                  top: 20,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Area
                  dataKey="totalAmount"
                  type="monotone"
                  stroke="#8884d8"
                  fill="#60a5fa"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistis;
