import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import MainLayOut from "../MainLayOut/MainLayOut";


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
        index:true,
        element: <Home></Home>,
      },
    ],
  },
]);




