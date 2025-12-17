import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import MainLayOut from "../MainLayOut/MainLayOut";
import Login from "../Pages/Login";
import Register from "../Pages/Resigter";
import AllBooks from "../Pages/AllBooks";
import Details from "../Pages/Details";
import DashboardLayout from "../Components/DashBoard/DashboardLayout ";
import MyOrders from "../Pages/MyOrders";
import Myprofile from "../Pages/Myprofile";
import Invoices from "../Pages/Invoices";
import AddBook from "../Pages/AddBook";
import MyBook from "../Pages/MyBooks";
import Orders from "../Pages/Orders";
import AllUsers from "../Pages/AllUsers";
import ManageBook from "../Pages/ManageBooks"
import AdminProfile from "../Pages/AdminProfile";
import BookEditPage from "../Pages/BookEditPage";
import Statistis from "../Pages/Statistis";
import IndexTrueRoute from "./IndexTrueRoute";







export const router = createBrowserRouter([


  
  {
    path: "/",
    element: <MainLayOut></MainLayOut>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        index: true,
        element: <Home></Home>,
      },

      {
        path: "/login",
        element: <Login></Login>,
      },

      {
        path: "/register",
        element: <Register></Register>,
      },
      {
        path: "/books",
        element: <AllBooks></AllBooks>,
      },

      {
        path: "/book-details",
        element: <Details></Details>,
      },
    ],
  },

  {
    path: "/dashboard",
    element: <DashboardLayout></DashboardLayout>,

    children: [
      {
        path: "/dashboard/my-orders",
        element: <MyOrders></MyOrders>,
      },

      {
        path: "/dashboard/my-profile",
        element: <Myprofile></Myprofile>,
      },

      {
        path: "/dashboard/invoice",
        element: <Invoices></Invoices>,
      },

      // libarian
      {
        path: "/dashboard/addbook",
        element: <AddBook></AddBook>,
      },

      {
        path: "/dashboard/mybooks",
        element: <MyBook></MyBook>,
      },

      {
        path: "/dashboard/orders",
        element: <Orders></Orders>,
      },
      {
        path: "/dashboard/mybooks/:id",
        element: <BookEditPage></BookEditPage>,
      },

      {
        path: "/dashboard/statistics",
        element: <Statistis></Statistis>,
      },

      {
       index:true,
        element: <IndexTrueRoute></IndexTrueRoute>,
      },

      // /dashboard/mybooks
      // admin

      {
        path: "/dashboard/allusers",
        element: <AllUsers></AllUsers>,
      },

      {
        path: "/dashboard/managebook",
        element: <ManageBook></ManageBook>,
      },

      {
        path: "/dashboard/adminprofile",
        element: <AdminProfile></AdminProfile>,
      },
    ],
  },
]);




