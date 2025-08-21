import React, { useState } from 'react';
import { useLoaderData, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FaUtensils, FaUtensilSpoon } from 'react-icons/fa';
import axios from 'axios';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const image_hosting_key = import.meta.env.VITE_IMAGE_HOSTING_KEY;
// console.log(image_hosting_key);
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}` 

const UpdateItem = () => {
    const navigate = useNavigate();
    const item = useLoaderData();
    const {name, category, price, recipe, image, _id} = item;
    const axiosSecure= useAxiosSecure();
    const [previewImage, setPreviewImage] = useState(image);
    const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()
  const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Create a temporary URL for the selected file
            const newImageURL = URL.createObjectURL(file);
            // Update the state with the new URL
            setPreviewImage(newImageURL);
        } else {
            // If the user cancels the selection, revert to the original image
            setPreviewImage(image);
        }
    };
  
  const onSubmit = async(data) => {
    console.log(data);
    console.log(data.image.length);
    //upload image to imgbb and get url
    const imageFile={image:data?.image[0]}
    let photo;
    if(data.image.length>0){
        const res = await axios.post(image_hosting_api, imageFile,{
            headers:{
                'content-type' : 'multipart/form-data'
            } 
        })
        if(res.data.success){
            photo = res.data.data.display_url;
        }
    }
    console.log(photo);
    const menuItem ={
        name: data.name,
        category: data.category,
        price: parseFloat(data.price),
        recipe: data.recipe,
        image: photo || image
    }
    axiosSecure.patch(`/menu/${_id}`,menuItem)
    .then(res=>{
        console.log(res.data);
        if(res.data.modifiedCount>0){
            reset();
            Swal.fire({
                position:"top-end",
                text: `Item updated to your menu`,
                icon: "success",
                showConfirmButton:false,
                timer: 1500
            });
            navigate('/dashboard/manageItems')
        }
    })
    // console.log(res.data);
  }
    return (
        <div className='md:pt-2 lg:pt-8 min-h-screen'>
            <h2 className='uppercase text-2xl md:text-3xl py-4 w-max mx-auto mb-2 md:mb-8 lg:mb-14'>Update item</h2>
            <div className='mx-4 md:mx-16 lg:mx-32 p-4 md:p-10 bg-[#F6F6F6]'>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className='mb-4'>
                        <p className='mb-3 text-sm md:text-base'>Recipe name*</p>
                        <input defaultValue={name} className='w-full py-3 px-4 md:py-4 md:px-6 rounded-lg border border-gray-300' {...register('name',{required:true})} type="text" placeholder='Recipe name' id="" />
                        {errors.name && <span className='text-red-600'>This field is required</span>}
                    </div>
                    <div className='mb-4 flex flex-col md:flex-row gap-4 md:gap-5'>
                        <div className='w-full md:w-1/2'>
                            <p className='mb-3 text-sm md:text-base'>Category*</p>
                            <select {...register("category",{required:true})} defaultValue={category} className="select select-ghost bg-white rounded-lg w-full h-[48px] md:h-[56px] border border-gray-300">
                                <option disabled>Category</option>
                                <option value={'salad'}>Salad</option>
                                <option value={'pizza'}>Pizza</option>
                                <option value={'soup'}>Soup</option>
                                <option value={'dessert'}>Dessert</option>
                                <option value={'drinks'}>Drinks</option>
                            </select>
                            {errors.category && <span className='text-red-600'>This field is required</span>}
                        </div>
                        <div className='w-full md:w-1/2'>
                            <p className='mb-3 text-sm md:text-base'>Price*</p>
                            <input defaultValue={price} {...register('price',{required:true})} className='w-full py-3 px-4 md:py-4 md:px-6 rounded-lg border border-gray-300' type="text" placeholder='Price' id="" />
                            {errors.price && <span className='text-red-600'>This field is required</span>}
                        </div>
                    </div>
                    <div className='mb-4'>
                        <p className='mb-3 text-sm md:text-base'>Recipe Details*</p>
                        <textarea defaultValue={recipe} {...register('recipe',{required:true})} className='w-full h-[150px] md:h-[200px] py-3 px-4 md:py-4 md:px-6 rounded-lg border border-gray-300' type="text" placeholder='Recipe Details' id="" />
                        {errors.recipe && <span className='text-red-600'>This field is required</span>}
                    </div>
                    <img className='w-24 h-20 md:w-36 md:h-32 mb-3' src={image} alt="" />
                    <input {...register("image")} type="file" className="block file-input file-input-ghost mb-4" />
                    <button className='flex items-center gap-1 bg-gradient-to-r from-[#b8a01f] to-[#b58130] py-2 px-4 rounded-lg text-white'>Update Item <FaUtensils/></button>
                </form>
            </div>
        </div>
    );
};

export default UpdateItem;