import axios from "axios"


export const imageLink = async(imageData) =>{
    const formData = new FormData()
    formData.append("image",imageData)
    const imagePost = await axios.post(
      `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMAGE_BB} `,
      formData
    );
return imagePost?.data?.data?.display_url;


}


export const userSave = async(userData)=>{


const data = axios.post(`http://localhost:3000/save-users`, userData);
console.log(data)
return data;

}

