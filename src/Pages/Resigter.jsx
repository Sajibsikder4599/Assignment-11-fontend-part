import React, { useContext, useState } from "react";

import Swal from "sweetalert2";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Components/AuthContex/AuthContex";
import { imageLink, userSave } from "../Components/Utils/Utils";
import useAuth from "../Components/useAuth/useAuth";


const Register = () => {
 const { user, setUser,userUpdate, userRegister,userLogin, googleSignIn, loading, setLoading } =
  useAuth();
   

const navigate = useNavigate();


const {
  register,
  handleSubmit,
  reset,
  formState: { errors },
} = useForm();



  

  




const onSubmit = async(data) => {
  

try {
  const image = data.photo[0];
  const name = data.name;
  const email = data.email;
  const password = data.password;
  const imageUrl = await imageLink(image);

  const userData = {
    name,
    email,
    imageUrl,
    role: "customer",
    login: new Date().toLocaleString(),
  };

  const updateData = {
    displayName: name,
    photoURL: imageUrl,
  };

  const userCredential =await userRegister(email, password);
  const user = userCredential.user;

  await userUpdate(updateData);
  setUser(user);

  const userSaveData = userSave(userData);
  console.log(userSaveData);

  reset();
  navigate("/");

  Swal.fire({
    position: "top-end",
    icon: "success",
    title: "Registration Successful",
    showConfirmButton: false,
    timer: 3000,
  });
} catch (error) {
  const errorCode = error.code;
  const errorMessage = error.message;
  console.log(error);
  Swal.fire({
    position: "top-end",
    icon: "error",
    title: "Not success Resigtrsation",
    showConfirmButton: false,
    timer: 3000,
  });
}



      
    };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col ">
        <div className="text-center mb-5">
          <h1 className="text-5xl text-gradiant mb-5 font-bold">
            Register now!
          </h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)}>
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input
                  type="email"
                  className="input"
                  placeholder="Email"
                  {...register("email", { required: true, maxLength: 30 })}
                />

                {errors.email && (
                  <p className="text-red-500">
                    {(errors.email.type === "required" &&
                      "Email is required") ||
                      (errors.email.type === "maxLength" &&
                        "Maximum 30 characters allowed")}
                  </p>
                )}

                <label className="label">Name</label>
                <input
                  type="text"
                  {...register("name", { required: true, maxLength: 20 })}
                  className="input"
                  placeholder="Name"
                />

                {errors.name && (
                  <p className="text-red-500">
                    {(errors.name.type === "required" && "Name is required") ||
                      (errors.name.type === "maxLength" &&
                        "Maximum 30 characters allowed")}
                  </p>
                )}

                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Pick a file</legend>
                  <input
                    type="file"
                    className="file-input"
                    {...register("photo", {
                      required: true,
                    })}
                  />
                  <label className="label">Max size 2MB</label>
                </fieldset>

                <label className="label">Password</label>
                <input
                  type="password"
                  className="input"
                  placeholder="Password"
                  {...register("password", {
                    required: true,
                    maxLength: 15,
                    minLength: {
                      value: 6,
                      message: "must minimum 6 length",
                    },

                    pattern: {
                      value:
                        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/,
                      message:
                        "password must ensure Capital,Small,Number and Special character",
                    },
                  })}
                />

                {errors.password && (
                  <p className="text-red-500">
                    {(errors.password.type === "required" &&
                      "password is required") ||
                      (errors.password.type === "maxLength" &&
                        "Maximum 20 characters allowed")}
                  </p>
                )}
                {errors.password && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.password.message}
                  </p>
                )}

                <button className="buttion-style py-2 rounded-sm  mt-4">
                  Resigter
                </button>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
