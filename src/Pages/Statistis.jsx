import React from 'react';
import { BarChart, Bar, AreaChart, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, Area } from "recharts";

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





    return (
      <div className="mt-10">
        <h1 className="text-gradiant font-bold my-2 text-center text-2xl">
          Last Week Orders
        </h1>
        <div className="w-full">
          <BarChart
            style={{
              width: "100%",
              maxWidth: "700px",
              maxHeight: "300px",
              aspectRatio: 1.618,
            }}
            responsive
            data={lastWeekData}
          >
            <XAxis dataKey="day" axisLine={true} tickLine={true} />
            <YAxis axisLine={true} tickLine={false} />
            <Bar dataKey="orders" fill="#60a5fa" />
          </BarChart>
        </div>

        <div
          style={{ width: "100%", maxWidth: "700px", height: "300px" }}
          className="mt-10"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={lastMonthRevenue}
              margin={{
                top: 20,
                right: 30,
                left: 0,
                bottom: 0,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="total"
                stroke="#8884d8"
                fill="#60a5fa"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
};

export default Statistis;