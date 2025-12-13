import React from 'react';
import Skider from '../Components/Slider/Skider';
import LatestBook from '../Components/LatestBooks/LatestBook';
import Customer from '../Components/Customer/Customer';
import TestMonial from '../Components/TestMonial/TestMonial';

const Home = () => {
    return (
        <div>
           <Skider></Skider>
           <LatestBook></LatestBook>
           <Customer></Customer>

           
        </div>
    );
};

export default Home;