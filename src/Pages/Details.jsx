

import Swal from "sweetalert2";
import photo from "../assets/Gemini_Generated_Image_jm2j7tjm2j7tjm2j.png"
import { useForm } from "react-hook-form";
import { useParams } from "react-router";
import { useEffect, useState } from "react";
import axios from "axios";
import useAuth from "../Components/useAuth/useAuth";

const Details = () => {
 

const {user} = useAuth()


  const {id }= useParams()
console.log(id)
  const date = new Date();
  const onlyDate = date.toLocaleDateString();


 const [MyBook, setMyBook] = useState();
 const [insertedId, SetInsertedId] = useState();
 useEffect(() => {
   const allBook = async () => {
     const result = await axios(
       `${import.meta.env.VITE_URL}/book-details/${id}`
     );

     setMyBook(result?.data);
     // setModify(!modfy);

     console.log(result);
   };

   allBook();
 }, [id, insertedId]);



console.log(MyBook)

const {
  register,
  handleSubmit,
  reset,
  formState: { errors },
} = useForm();

const onSubmit = async(data) => {
  console.log(data);
 


const orderData = {
  bookId: id,
  bookName: MyBook?.bookName,
  bookPrice: MyBook?.bookPrice,
  userName: user?.displayName,
  userEmail: user?.email,

 addToDate: onlyDate,
  Payment: "Unpaid",
  status: "Pending",
};




try{
  const result = await axios.post(
    `${import.meta.env.VITE_URL}/all-orders`,
    orderData
  );
SetInsertedId(result.data.insertedId);
  console.log();

   Swal.fire({
     position: "top-end",
     icon: "success",
     title: "Place Oder  Successfull",
     showConfirmButton: false,
     timer: 3000,
   });


   reset();
   document.getElementById("my_modal_5").close();




 


}catch(error){
  console.log(error)

     Swal.fire({
       position: "top-end",
       icon: "error",
       title: "Place Oder  Not Successfull",
       showConfirmButton: false,
       timer: 3000,
     });

}

};


const addToWhiteList = async() =>{
  const addToList = {
    bookId: id,
    bookName: MyBook?.bookName,
    bookPrice: MyBook?.bookPrice,
    userName: user?.displayName,
    userEmail: user?.email,
    bookImage:MyBook.bookImage,

    orderDate: onlyDate,
    Payment: "Unpaid",
    status: "Pending",
  };
  // /all-whiteList-books




try{
  const result = await axios.post(
    `${import.meta.env.VITE_URL}/all-whiteList-books`,
    addToList
  );
SetInsertedId(result.data.insertedId);
  console.log();

   Swal.fire({
     position: "top-end",
     icon: "success",
     title: "  Successfull",
     showConfirmButton: false,
     timer: 3000,
   });


   reset();
   document.getElementById("my_modal_5").close();




 


}catch(error){
  console.log(error)

     Swal.fire({
       position: "top-end",
       icon: "error",
       title: " Not Successfull",
       showConfirmButton: false,
       timer: 3000,
     });

}







}

  return (
    <div className="w-10/12 mx-auto my-5">
      <div className="text-center ">
        <h1
          className="text-5xl cursor-pointer pb-5  bg-gradient-to-r text-transparent
             from-indigo-500 via-purple-500 to-pink-500  bg-clip-text  font-bold"
        >
          Details Book
        </h1>
      </div>
      <div className="card bg-base-100  shadow-sm">
        <figure>
          <img src={MyBook?.bookImage} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-emerald-700">
            Book Name : {MyBook?.bookName}
          </h2>
          <p className="text-emerald-300">
            Ecvellent for Every Readers.So you must read this book
          </p>
          <p className="font-bold text-emerald-500">
            Author : {MyBook?.bookAuthor}
          </p>
          <p className="font-bold text-emerald-500">
            Price : ${MyBook?.bookPrice}{" "}
          </p>

          <p className="font-bold text-emerald-500 inline-flex mr-2">
            {" "}
            Status :{" "}
            {insertedId ? <p className="text-yellow-400">Pending</p> : ""}{" "}
          </p>

          <p className="font-bold text-emerald-500 inline-flex mr-2">
            {" "}
            Payment :{" "}
            {insertedId ? <p className="text-red-400 ">Unpaid</p> : ""}{" "}
          </p>

          <div className="card-actions justify-end">
            <button
              className="btn outline-0 cursor-pointer buttion-style "
              onClick={addToWhiteList}
            >
              Add to Whitelist
            </button>
            {/* Open the modal using document.getElementById('ID').showModal() method */}
            <button
              className="btn outline-0 cursor-pointer buttion-style "
              onClick={() => document.getElementById("my_modal_5").showModal()}
            >
              Order Now
            </button>
            <dialog
              id="my_modal_5"
              className="modal modal-bottom sm:modal-middle"
            >
              <div className="modal-box">
                <h3 className="font-bold text-center text-gradiant text-2xl">
                  Confirm Your Order
                </h3>
                <p className="py-4">
                  <form action=""></form>
                </p>
                <div className="">
                  <form method="dialog" onSubmit={handleSubmit(onSubmit)}>
                    <div>
                      <label className="label mr-5 ">Name</label>
                      <input
                        readOnly
                        value={user?.displayName}
                        type="name"
                        {...register("name", { maxLength: 20 })}
                        className="input mb-2"
                        placeholder="Name"
                      />

                      <br></br>
                      <label className="label mr-6 ">Email</label>
                      <input
                        readOnly
                        value={user?.email}
                        type="email"
                        {...register("email", {
                          maxLength: 20,
                        })}
                        className="input mb-2"
                        placeholder="Email"
                      />
                      <br></br>
                      <label className="label  mr-2">Number</label>
                      <input
                        type="number"
                        {...register("number", {
                          required: true,
                          maxLength: 20,
                        })}
                        className="input  mb-2"
                        placeholder="Number"
                      />
                      <br></br>
                      <label className="label mr-5">Adress</label>
                      <input
                        type="text"
                        {...register("adress", {
                          required: true,
                          maxLength: 20,
                        })}
                        className="input "
                        placeholder="Adress"
                      />
                    </div>

                    <div className="flex justify-between mt-8">
                      <button
                        type="submit"
                        className="btn outline-0 cursor-pointer buttion-style"
                      >
                        Place To Order
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          document.getElementById("my_modal_5").close()
                        }
                        className="btn outline-0 cursor-pointer ml-2 buttion-style"
                      >
                        Cancel
                      </button>
                    </div>
                    {/* if there is a button in form, it will close the modal */}
                  </form>
                </div>
              </div>
            </dialog>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
