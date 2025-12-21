import React, { useEffect, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer, GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import axios from 'axios';
import { marker } from 'leaflet';

const Mymap = () => {
    const position = [23.6809, 90.39];

const [mapData1,setMapData1] = useState([])
useEffect(()=>{
    const mapData = async () =>{
      const result = await fetch("/ServiceCenter.json")
        .then((res) => res.json())
        .then((data) => setMapData1(data));
      
    }
    mapData()
},[])


// const result = fetch("/ServiceCenter.js")
//   .then((res) => res.json())
//   .then((data) => console.log(data));
// console.log(result)




    return (
      <div className="w-10/12 mx-auto my-8">
        <h1 className="text-5xl cursor-pointer pb-5 text-center my-5 text-gradiant font-bold">
          Our Coverage Area
        </h1>

        <div className="w-full h-[600px] border">
          <MapContainer
            className="h-[600px]"
            center={position}
            zoom={7}
            scrollWheelZoom={false}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {mapData1?.map((marker) => (
              <Marker position={[marker.lat, marker.long]}>
                <Popup>{marker.district}</Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        
      </div>
    );
};

export default Mymap;