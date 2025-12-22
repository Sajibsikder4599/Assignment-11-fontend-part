import React from 'react';
import Home from '../Pages/Home';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';
import { Outlet } from 'react-router';
import useAuth from '../Components/useAuth/useAuth';
import Spiner from '../Components/Spiner/Spiner';

const MainLayOut = () => {


 const {loading} =  useAuth()
    return (
      <div>
        <Navbar></Navbar>
        <div className="min-h-[calc(100vh-350px)]">
          {loading ? <Spiner></Spiner> : <Outlet></Outlet>}
        </div>
        <Footer></Footer>
      </div>
    );
};

export default MainLayOut;