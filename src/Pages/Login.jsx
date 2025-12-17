import React, { useContext } from "react";
import { FcGoogle } from "react-icons/fc";

import Swal from "sweetalert2";
// import { AuthContext } from "../AuthContex/AuthContex";
// import { useNavigate } from "react-router";

import { GoogleAuthProvider } from "firebase/auth";
import useAuth from "../Components/useAuth/useAuth";
import { useNavigate } from "react-router";
import { imageLink, userSave } from "../Components/Utils/Utils";
import { useForm } from "react-hook-form";

const provider = new GoogleAuthProvider();

const Login = () => {
const {
  register,
  handleSubmit,
  reset,
  formState: { errors },
} = useForm();

const navigate = useNavigate();
const { user, setUser, userLogin, googleSignIn, loading, setLoading } =
  useAuth();



  const handleGooglrLogin = () => {





    googleSignIn(provider)
      .then((result) => {
        // This gives you a Google Access Token. You can use it to access the Google API.
        const credential = GoogleAuthProvider.credentialFromResult(result);
        
        // The signed-in user info.
        const user = result.user;

  const userData = {
    name:user?.displayName,

    email:user?.email,

    imageUrl:user?.photoURL,
    role: "customer",
    login: new Date().toLocaleString(),
  };

   



       
        setUser(user);
         const userSaveData = userSave(userData);
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Login Successfull",
          showConfirmButton: false,
          timer: 2000,
        });
        navigate("/");
      })
      .catch((error) => {
        // Handle Errors here.
        const errorCode = error.code;
        const errorMessage = error.message;
        // The email of the user's account used.
        const email = error.customData.email;
        // The AuthCredential type that was used.
        const credential = GoogleAuthProvider.credentialFromError(error);
        // ...
      });
  };


const onSubmit = async(data) => {
  
  console.log(data)

try {


const email = data.email;
const password = data.password;

 const userCredential = await  userLogin(email,password)
 const user = userCredential.user;
  setUser(user);
console.log("hello")
  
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
        <div className="text-center ">
          <h1 className="text-5xl cursor-pointer pb-5  text-gradiant  font-bold">
            Login now!
          </h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)}>
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input
                  type="email"
                  {...register("email", { required: true, maxLength: 30 })}
                  className="input"
                  placeholder="Email"
                />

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

                
                  })}
                />

                <button
                  type="button"
                  onClick={handleGooglrLogin}
                  className="btn cursor-pointer buttion-style  mt-4"
                >
                  <FcGoogle /> Login With Google
                </button>

                <button
                  // onClick={handleLogin}
                  className="buttion-style py-1 rounded-sm"
                >
                  Login
                </button>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
