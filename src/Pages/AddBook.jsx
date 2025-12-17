import React from 'react';
import { useForm } from 'react-hook-form';
import { imageLink } from '../Components/Utils/Utils';
import Swal from 'sweetalert2';
import useAuth from '../Components/useAuth/useAuth';
import axios from 'axios';

const AddBook = () => {

const {
  user,
  setUser,
  userUpdate,
  userRegister,
  userLogin,
  googleSignIn,
  loading,
  setLoading,
} = useAuth();

const {
  register,
  handleSubmit,
  reset,
  formState: { errors },
} = useForm();



const onSubmit = async(data) => {
  

try {
  const bookPhoto = data.bookPhoto[0];
  const bookName = data.bookName;
  const status = data.status;
const bookAuthor = data.bookAuthor;
const bookPrice = data.bookPrice;
  const imageUrl = await imageLink(bookPhoto);


console.log(data)


  const BookData = {
    name : user?.displayName,
    email : user?.email,
   bookImage: imageUrl,
   status,
   bookPrice,
   bookAuthor,
    bookName,
    date: new Date().toLocaleString(),
  };

const result = await axios.post(
  `${import.meta.env.VITE_URL}/all-books`,
  BookData
);

console.log(result)

  reset();


  Swal.fire({
    position: "top-end",
    icon: "success",
    title: "Add Book Successful",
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
    title: "Not success Add Book",
    showConfirmButton: false,
    timer: 3000,
  });
}}





      return (
        <div className="hero bg-base-200 min-h-screen">
          <div className="hero-content flex-col ">
            <div className="text-center ">
              <h1 className="text-5xl cursor-pointer pb-5  text-gradiant  font-bold">
                Add Book Form
              </h1>
            </div>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
              <div className="card-body">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <fieldset className="fieldset">
                    <label className="label">Book Name</label>
                    <input
                      required
                      type="text"
                      {...register("bookName", {
                        required: true,
                        
                      })}
                      className="input"
                      placeholder="Book Name"
                    />

                    <label className="label">Price</label>
                    <input
                      required
                      type="number"
                      {...register("bookPrice", {
                        required: true,
                        maxLength: 30,
                      })}
                      className="input"
                      placeholder="Price"
                    />

                    <label className="label">Author</label>
                    <input
                      required
                      type="text"
                      {...register("bookAuthor", {
                        required: true,
                        maxLength: 30,
                      })}
                      className="input"
                      placeholder="Book Author"
                    />

                    <label className="label">Photo_URL</label>
                    <input
                      required
                      type="file"
                      {...register("bookPhoto", {
                        required: true,
                      })}
                      className="file-input"
                      placeholder="URL"
                    />

                    <label className="label">Status</label>
                    <select
                      defaultValue=""
                      className="select select-error"
                      {...register("status", {
                        required: true,
                      })}
                    >
                      <option disabled={true} value="">
                        Pick a Status
                      </option>

                      <option value="publish">Publish</option>
                      <option value="unPublish">Unpublish</option>
                    </select>

                    <button className="btn cursor-pointer buttion-style mt-4">
                    {
                      loading ? "loading..." : "Add Book"
                    }
                    </button>
                  </fieldset>
                </form>
              </div>
            </div>
          </div>
        </div>
      );
};

export default AddBook;