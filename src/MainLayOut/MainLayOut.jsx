import React from 'react';
import Home from '../Pages/Home';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';
import { Outlet } from 'react-router';

const MainLayOut = () => {
    return (
      <div>
        <Navbar></Navbar>
        <div className="min-h-[calc(100vh-350px)]">
          <Outlet></Outlet>
        </div>
        <Footer></Footer>
      </div>
    );
};

export default MainLayOut;