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
import SucessPayment from "../Pages/SucessPayment"
import axios from "axios";
import PrivateRoute from "./PrivateRoute";
import AdminRoute from "./AdminRoute";
import Error from "../Pages/Error";
import Spiner from "../Components/Spiner/Spiner";
import WhiteList from "../Pages/WhiteList";






export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayOut></MainLayOut>,
    errorElement: <Error></Error>,
    hydrateFallbackElement: <Spiner />,
    children: [
      {
        path: "/",
        element: <Home></Home>,
        // loader :  ()=>fetch("/ServiceCenter.json").then(res=>res.json())
      },
      {
        index: true,
        element: <Home></Home>,
      },

      // payment-success

      {
        path: "/login",
        element: <Login></Login>,
      },

      {
        path: "/payment-success",
        element: (
          <PrivateRoute>
            <SucessPayment></SucessPayment>
          </PrivateRoute>
        ),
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
        path: "/book-details/:id",
        element: (
          <PrivateRoute>
            <Details></Details>
          </PrivateRoute>
        ),
      },
    ],
  },

  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout></DashboardLayout>
      </PrivateRoute>
    ),

    children: [
      {
        path: "/dashboard/my-orders",
        element: (
          <PrivateRoute>
            <MyOrders></MyOrders>
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/my-whitelist",
        element: (
          <PrivateRoute>
           <WhiteList></WhiteList>
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/my-profile",
        element: (
          <PrivateRoute>
            {" "}
            <Myprofile></Myprofile>
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/invoice",
        element: (
          <PrivateRoute>
            <Invoices></Invoices>
          </PrivateRoute>
        ),
      },

      // libarian
      {
        path: "/dashboard/addbook",
        element: (
          <PrivateRoute>
            <AddBook></AddBook>
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/mybooks",
        element: (
          <PrivateRoute>
            <MyBook></MyBook>
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/orders",
        element: (
          <PrivateRoute>
            <Orders></Orders>
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/mybooks/:id",
        element: (
          <PrivateRoute>
            {" "}
            <BookEditPage></BookEditPage>
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/statistics",
        element: (
          <PrivateRoute>
            {" "}
            <Statistis></Statistis>
          </PrivateRoute>
        ),
      },

      {
        index: true,
        element: (
          <PrivateRoute>
            <IndexTrueRoute></IndexTrueRoute>
          </PrivateRoute>
        ),
      },

      // /dashboard/mybooks
      // admin

      {
        path: "/dashboard/allusers",
        element: (
          <PrivateRoute>
            {" "}
            <AdminRoute>
              <AllUsers></AllUsers>
            </AdminRoute>
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/managebook",
        element: (
          <PrivateRoute>
            <AdminRoute>
              {" "}
              <ManageBook></ManageBook>
            </AdminRoute>
          </PrivateRoute>
        ),
      },

      {
        path: "/dashboard/adminprofile",
        element: (
          <PrivateRoute>
            <AdminRoute>
              <AdminProfile></AdminProfile>
            </AdminRoute>
          </PrivateRoute>
        ),
      },
    ],
  },
]);




