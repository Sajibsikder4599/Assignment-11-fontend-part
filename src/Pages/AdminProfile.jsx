import React from "react";
import logo from "../assets/Gemini_Generated_Image_jm2j7tjm2j7tjm2j.png";
import useAuth from "../Components/useAuth/useAuth";
import useAuthUserRole from "../Components/authUserRole/useAuthUserRole";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { imageLink } from "../Components/Utils/Utils";
import Spiner from "../Components/Spiner/Spiner";
const AdminProfile = () => {
  const { user, loading, userRegister, setUser, userUpdate } = useAuth();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const data = useAuthUserRole();

  if (isPending) return <Spiner></Spiner>;

  const onSubmit = async (data) => {
    try {
      const image = data.photo[0];
      const name = data.name;

      const imageUrl = await imageLink(image);

      const userData = {
        name,

        imageUrl,
      };

      console.log(userData);

      const updateData = {
        displayName: name,
        photoURL: imageUrl,
      };

      await userUpdate(updateData);
      setUser(user);

      // const userSaveData = userSave(userData);
      // console.log(userSaveData);

      reset();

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
    <div>
      <div className="w-10/12 mx-auto mt-10">
        <p className=" text-center cursor-pointer font-bold text-4xl bg-gradient-to-r text-transparent from-indigo-500 via-purple-500 to-pink-500  bg-clip-text ">
          <strong className="cursor-pointer font-bold text-4xl text-gradiant">
            Admin Profile
          </strong>{" "}
        </p>
        <div className="grid sm:grid-cols-2 gap-5 grid-cols-1">
          <div className="card bg-base-100 p-5 shadow-sm my-10">
            <figure className="pt-5">
              <div className=" w-50 h-50 border rounded-full">
                <img
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-full object-cover border-2 border-amber-200 shadow-md bg-amber-100"
                  src={user?.photoURL}
                />
              </div>
            </figure>
            <div className="card-body  flex justify-center items-center">
              <h2 className="card-title text-center text-emerald-500">
                Name : {user?.displayName}
              </h2>

              <p className="card-title text-center text-emerald-500">
                Email : {user?.email}
              </p>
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
                    <form onSubmit={handleSubmit(onSubmit)}>
                      <fieldset className="fieldset">
                        <label className="label">Name</label>
                        <input
                          type="text"
                          {...register("name", {
                            required: true,
                            maxLength: 20,
                          })}
                          className="input"
                          placeholder="name"
                        />

                        <label className="label">Profile Image </label>
                        <input
                          type="file"
                          className="file-input"
                          placeholder="Profile Image"
                          {...register("photo", {
                            required: true,
                          })}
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
