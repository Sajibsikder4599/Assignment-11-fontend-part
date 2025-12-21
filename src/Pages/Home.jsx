import React from 'react';
import Skider from '../Components/Slider/Skider';
import LatestBook from '../Components/LatestBooks/LatestBook';
import Customer from '../Components/Customer/Customer';
import TestMonial from '../Components/TestMonial/TestMonial';

import Mymap from '../Components/Map/Mymap';

import WellDesign from '../Components/WellDesign/WellDesign';
import HowItWorks from '../Components/HowWeWorks/HowWeWorks';


const Home = () => {

 
    return (
        <div>
           <Skider></Skider>
           <LatestBook></LatestBook>
           <Customer></Customer>
<Mymap></Mymap>



<WellDesign></WellDesign>


<HowItWorks></HowItWorks>
           
        </div>
    );
};

export default Home;