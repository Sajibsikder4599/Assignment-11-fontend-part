import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router';
import Swal from 'sweetalert2';
import { imageLink } from '../Components/Utils/Utils';

const BookEditPage = () => {

const {id} = useParams()


  const [book, setBook] = useState();

  useEffect(() => {
    const allBook = async () => {
      const result = await axios(`${import.meta.env.VITE_URL}/book/${id}`);

      setBook(result?.data);
    };

    allBook();
  }, [id]);

const {
  register,
  handleSubmit,
  reset,
  formState: { errors },
} = useForm();

const onSubmit = async (data) => {
  try {
    const bookPhoto = data.bookPhoto[0];
    const bookName = data.bookName;
   
    const bookAuthor = data.bookAuthor;
    const bookPrice = data.bookPrice;
    const imageUrl = await imageLink(bookPhoto);

    console.log(data);

    const BookData = {
      
    
      bookImage: imageUrl,
     
      bookPrice,
      bookAuthor,
      bookName,
      
    };

    const result = await axios.patch(
      `${import.meta.env.VITE_URL}/book/${id}`,
      BookData
    );

    console.log(result);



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
  }
};








    return (
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col ">
          <div className="text-center ">
            <h1 className="text-5xl cursor-pointer pb-5  text-gradiant  font-bold">
              Update Book
            </h1>
          </div>
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset className="fieldset">
                  <label className="label">Book Name</label>
                  <input
                    defaultValue={book?.bookName}
                    type="text"
                    {...register("bookName", {
                      required: true,
                    })}
                    className="input"
                    placeholder="Service Name"
                  />

                  <label className="label">Price</label>
                  <input
                    type="number"
                    {...register("bookPrice", {
                      required: true,
                      maxLength: 30,
                    })}
                    className="input"
                    placeholder="Price"
                    defaultValue={book?.bookPrice}
                  />

                  <label className="label">Author</label>
                  <input
                    type="text"
                    {...register("bookAuthor", {
                      required: true,
                      maxLength: 30,
                    })}
                    className="input"
                    placeholder="Book Author"
                    defaultValue={book?.bookAuthor}
                  />

                  <label className="label">Photo_URL</label>
                  <input
                    type="file"
                    {...register("bookPhoto", {
                      required: true,
                    })}
                    className="file-input"
                    placeholder="URL"
                    defaultValue={book?.bookImage}
                  />

                  <button className="btn cursor-pointer text-white buttion-style  mt-4">
                    Update
                  </button>
                </fieldset>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
};

export default BookEditPage;