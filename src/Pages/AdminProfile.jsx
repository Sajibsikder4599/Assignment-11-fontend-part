import React from 'react';
import logo from "../assets/Gemini_Generated_Image_xfrr21xfrr21xfrr - Copy.png"
const AdminProfile = () => {
     return (
        <div>
          <div className="w-10/12 mx-auto mt-10">
            <p className=" text-center cursor-pointer font-bold text-4xl bg-gradient-to-r text-transparent from-indigo-500 via-purple-500 to-pink-500  bg-clip-text ">
              <strong className="cursor-pointer font-bold text-4xl text-gradiant">
                Profile
              </strong>{" "}
            </p>
            <div className="grid sm:grid-cols-2 gap-5 grid-cols-1">
              <div className="card bg-base-100 p-5 shadow-sm my-10">
                <figure className="pt-5">
                  <div className=" w-50 h-50 rounded-full">
                    <img
                      className="w-full h-full rounded-full bg-amber-100"
                      src={logo}
                    />
                  </div>
                </figure>
                <div className="card-body  flex justify-center items-center">
                  <h2 className="card-title text-center text-emerald-500">
                    Name :
                  </h2>
   
                  <h2 className="card-title text-center text-emerald-500">
                    Email :
                  </h2>
   
                  <h2 className="card-title text-center text-emerald-500">
                    Last Login :
                  </h2>
                </div>
              </div>
   
              <div className="mt-10 rounded-sm">
                <div className="hero card bg-base-200 ">
                  <div className="hero-content flex-col ">
                    <div className="text-center ">
                      <h1 className="text-3xl cursor-pointer pb-5  text-gradiant font-bold">
                        Update Admin Profile
                      </h1>
                    </div>
                    <div className="card bg-base-100 w-full   shadow-2xl">
                      <div className="card-body">
                        <form action="">
                          <fieldset className="fieldset">
                            <label className="label">Name</label>
                            <input
                              type="text"
                              name="name"
                              className="input"
                              placeholder="name"
                            />
   
                            <label className="label">Profile Image </label>
                            <input
                              type="file"
                              className="file-input"
                              placeholder="Profile Image"
                              name="url"
                            />
   
                            <button className="btn cursor-pointer text-white font-medium text-xl buttion-style  mt-4">
                              Update
                            </button>
                          </fieldset>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
};

export default AdminProfile;