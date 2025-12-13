import React from "react";
import { FaHandshake } from "react-icons/fa";
import { MdOutlineVerified, MdMoreTime } from "react-icons/md";
const Customer = () => {
  return (
    //  className='grid sm:grid-cols-3 grid-cols-1'
    <div className="w-10/12 mx-auto ">
      <p className="text-3xl font-bold text-center ">
        Why{" "}
        <strong className="cursor-pointer font-bold text-4xl bg-gradient-to-r text-transparent from-indigo-500 via-purple-500 to-pink-500  bg-clip-text">
          Choose Us !
        </strong>{" "}
      </p>
      <div className="grid sm:grid-cols-3 gap-8 grid-cols-1">
        <div className="card bg-base-100  shadow-sm my-10">
          <figure className="pt-5">
            <p className="bg-pink-100 p-10 rounded-full">
              <FaHandshake className="text-6xl text-purple-700" />
            </p>
          </figure>
          <div className="card-body  flex justify-center items-center">
            <h2 className="card-title text-center text-pink-600">
              Test & Verified Professionals
            </h2>
          </div>
        </div>

        <div className="card bg-base-100  shadow-sm my-10">
          <figure className="pt-5">
            <p className="bg-pink-100 p-10 rounded-full">
              <MdOutlineVerified className="text-6xl text-purple-700" />
            </p>
          </figure>
          <div className="card-body  flex justify-center items-center">
            <h2 className="card-title text-center text-pink-600">
              Quality & Service Gurantee
            </h2>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm my-10">
          <figure className="pt-5">
            <p className="bg-pink-100 p-10 rounded-full">
              <MdMoreTime className="text-6xl text-purple-700" />
            </p>
          </figure>
          <div className="card-body  flex justify-center items-center">
            <h2 className="card-title text-center text-pink-600">
              Save Time & Effort!
            </h2>
          </div>
        </div>
      </div>

      <div className="w-10/12 mx-auto ">
        <p className="text-3xl font-bold text-center ">
          Customer
          <strong className="cursor-pointer font-bold text-4xl bg-gradient-to-r text-transparent from-indigo-500 via-purple-500 to-pink-500  bg-clip-text">
            Testimonials
          </strong>{" "}
        </p>
        <div className="grid sm:grid-cols-3 gap-5 grid-cols-1">
          <div className="card bg-base-100 p-5 shadow-sm my-10">
            <figure className="pt-5">
              <div className=" w-50 h-50">
                <img
                  className="w-full  rounded-full"
                  src="https://i.ibb.co.com/zhymQXT0/Gemini-Generated-Image-g8das5g8das5g8da.png"
                  alt=""
                />
              </div>
            </figure>
            <div className="card-body  flex justify-center items-center">
              <h2 className="card-title text-center text-pink-600">
                Mrs Smith
              </h2>
            </div>

            <div>
              <p className="text-purple-300 px-5 text-center pb-5">
                "Local & Reliable: May life be so much easier! Finding a
                reliable plumber was a breeze with HomeHero. Highly recommend
                their service!"
              </p>
            </div>
          </div>

          <div className="card bg-base-100 p-5 shadow-sm my-10">
            <figure className="pt-5">
              <div className=" w-50 h-50">
                <img
                  className="w-full  rounded-full"
                  src="https://i.ibb.co.com/Jw5ZWm5b/Gemini-Generated-Image-1kmf1k1kmf1k1kmf.png"
                  alt=""
                />
              </div>
            </figure>
            <div className="card-body  flex justify-center items-center">
              <h2 className="card-title text-center text-pink-600">Aditra</h2>
            </div>

            <div>
              <p className="text-purple-300 px-5 text-center pb-5">
                "Satisfaction Guaranteed: We stand by the services you receive.
                Experience peace of mind with HomeHero.!"
              </p>
            </div>
          </div>

          <div className="card bg-base-100 p-5 shadow-sm my-10">
            <figure className="pt-5">
              <div className=" w-50 h-50">
                <img
                  className="w-full  rounded-full"
                  src="https://i.ibb.co.com/4wdt4fQN/Gemini-Generated-Image-bffxx7bffxx7bffx.png"
                  alt=""
                />
              </div>
            </figure>
            <div className="card-body  flex justify-center items-center">
              <h2 className="card-title text-center text-pink-600">Mrs Pang</h2>
            </div>

            <div>
              <p className="text-purple-300 px-5 text-center pb-5">
                "Save Time & Effort: Book in minutes, manage everything online,
                and enjoy your free time.!"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Customer;
