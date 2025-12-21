import React, { useEffect } from "react";
import { FaHandshake } from "react-icons/fa";
import { MdOutlineVerified, MdMoreTime } from "react-icons/md";
import { CiDeliveryTruck } from "react-icons/ci";
import Testimonial from "../TestMonial/TestMonial";

import AOS from "aos";
import "aos/dist/aos.css";
const Customer = () => {

  useEffect(() => {
    AOS.init();
  }, []);
  return (
    //  className='grid sm:grid-cols-3 grid-cols-1'
    <div className="w-10/12 mx-auto ">
      <p className="text-3xl font-bold text-center ">
        Why{" "}
        <strong className="cursor-pointer font-extrabold text-4xl text-gradiant ">
          Choose Us !
        </strong>{" "}
      </p>
      <div className="grid sm:grid-cols-3 gap-8 grid-cols-1">
        <div
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="2500"
          className="card bg-base-100  shadow-sm my-10"
        >
          <figure className="pt-5">
            <p className="bg-emerald-100 p-10 rounded-full">
              <CiDeliveryTruck className="text-6xl text-emerald-300" />
            </p>
          </figure>
          <div className="card-body  flex justify-center items-center">
            <h2 className="card-title text-center text-emerald-700">
              Fast Delivery
            </h2>

            <p className="text-emerald-300">
              Same-day delivery in major cities.
            </p>
          </div>
        </div>

        <div
          data-aos="zoom-in"
          data-aos-easing="linear"
          data-aos-duration="2500"
          className="card bg-base-100  shadow-sm my-10"
        >
          <figure className="pt-5">
            <p className="bg-emerald-100 p-10 rounded-full">
              <MdOutlineVerified className="text-6xl text-emerald-300" />
            </p>
          </figure>
          <div className="card-body  flex justify-center items-center">
            <h2 className="card-title text-center text-emerald-700">
              Quality & Service Gurantee
            </h2>
          </div>
        </div>

        <div
          data-aos="fade-up"
          data-aos-easing="linear"
          data-aos-duration="2500"
          className="card bg-base-100 shadow-sm my-10"
        >
          <figure className="pt-5">
            <p className="bg-emerald-100 p-10 rounded-full">
              <MdMoreTime className="text-6xl text-emerald-300" />
            </p>
          </figure>
          <div className="card-body  flex justify-center items-center">
            <h2 className="card-title text-center text-emerald-700">
              Save Time & Effort!
            </h2>
          </div>
        </div>
      </div>

      <div className="w-10/12 mx-auto ">
        <p className="sm:text-3xl  font-bold text-center ">
          Customer
          <strong className="cursor-pointer font-extrabold text-4xl text-gradiant">
            Testimonials
          </strong>{" "}
        </p>
        <Testimonial></Testimonial>
      </div>
    </div>
  );
};

export default Customer;
