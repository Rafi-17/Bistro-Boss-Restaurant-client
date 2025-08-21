import React from 'react';
import { useForm } from 'react-hook-form';
import { FaUtensils, FaUtensilSpoon } from 'react-icons/fa';
import axios from 'axios';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const image_hosting_key = import.meta.env.VITE_IMAGE_HOSTING_KEY;
// console.log(image_hosting_key);
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}` 
const AddItems = () => {
    const axiosSecure= useAxiosSecure();
    const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const onSubmit = async(data) => {
    //upload image to imgbb and get url
    const imageFile={image:data.image[0]}
    const res = await axios.post(image_hosting_api, imageFile,{
        headers:{
            'content-type' : 'multipart/form-data'
        } 
    })
    if(res.data.success){
        const menuItem ={
            name: data.name,
            category: data.category,
            price: parseFloat(data.price),
            recipe: data.recipe,
            image: res.data.data.display_url
        }
        axiosSecure.post('/menu',menuItem)
        .then(res=>{
            if(res.data.insertedId){
                reset();
                Swal.fire({
                    position:"top-end",
                    text: `${data.name} added to your menu`,
                    icon: "success",
                    showConfirmButton:false,
                    timer: 1500
                });
            }
        })
    }
    // console.log(res.data);
  }
        return (
        <div className='pt-2 lg:pt-8 min-h-screen'>
            <h3 className='text-[#D1A054] text-center font-medium text-sm md:text-base mb-4'>---What's new?---</h3>
            <h2 className='uppercase text-2xl md:text-3xl py-4 border-y-4 border-[#E8E8E8] w-max mx-auto mb-8 lg:mb-14'>Add an item</h2>
            <div className='mx-4 md:mx-32 p-4 md:p-10 bg-[#F6F6F6]'>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className='mb-4'>
                        <p className='mb-3 text-sm md:text-base'>Recipe name*</p>
                        <input className='w-full py-3 px-4 md:py-4 md:px-6 rounded-lg border border-gray-300' {...register('name',{required:true})} type="text" placeholder='Recipe name' id="" />
                        {errors.name && <span className='text-red-600'>This field is required</span>}
                    </div>
                    <div className='mb-4 flex flex-col md:flex-row gap-4 md:gap-5'>
                        <div className='w-full md:w-1/2'>
                            <p className='mb-3 text-sm md:text-base'>Category*</p>
                            <select {...register("category",{required:true})} defaultValue="Category" className="select select-ghost bg-white rounded-lg w-full h-[48px] md:h-[56px] border border-gray-300">
                                <option disabled={true}>Category</option>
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
                            <input {...register('price',{required:true})} className='w-full py-3 px-4 md:py-4 md:px-6 rounded-lg border border-gray-300' type="text" placeholder='Price' id="" />
                            {errors.price && <span className='text-red-600'>This field is required</span>}
                        </div>
                    </div>
                    <div className='mb-4'>
                        <p className='mb-3 text-sm md:text-base'>Recipe Details*</p>
                        <textarea {...register('recipe',{required:true})} className='w-full h-[150px] md:h-[200px] py-3 px-4 md:py-4 md:px-6 rounded-lg border border-gray-300' type="text" placeholder='Recipe Details' id="" />
                        {errors.recipe && <span className='text-red-600'>This field is required</span>}
                    </div>
                    <input {...register("image",{required:true})} type="file" className="block file-input file-input-ghost mb-4" />
                    {errors.image && <span className='text-red-600'>This field is required</span>}
                    <button className='flex items-center gap-1 bg-gradient-to-r from-[#b8a01f] to-[#b58130] py-2 px-4 rounded-lg text-white'>Add Item <FaUtensils/></button>
                </form>
            </div>
        </div>
    );
};

export default AddItems;