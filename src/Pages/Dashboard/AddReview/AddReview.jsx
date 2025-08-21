import React from 'react';
import { useForm } from 'react-hook-form';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { FaRocket } from 'react-icons/fa';
import useAuth from '../../../hooks/useAuth';
import Swal from 'sweetalert2';

const AddReview = () => {
    const axiosSecure= useAxiosSecure();
    const {user} = useAuth();
    const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    } = useForm()
    const onSubmit= async(data)=>{
        const reviewData = {
            name: user?.displayName,
            email: user?.email, 
            details: data.review,
            rating:parseInt(data.rating)
        }
        axiosSecure.post('/reviews',reviewData)
        .then(res=>{
            if(res.data.insertedId){
                Swal.fire({
                text: "Thank you for your review!",
                icon: "success"
                });
                reset();
            }
        })
    }
    return (
        <div className='pt-2 md:pt-8 min-h-screen'>
            <h3 className='text-[#D1A054] text-center font-medium text-sm md:text-base mb-4'>---What's new?---</h3>
            <h2 className='uppercase text-2xl md:text-3xl py-4 border-y-4 border-[#E8E8E8] w-max mx-auto mb-8 md:mb-14'>Add an item</h2>
            <div className='mx-4 md:mx-32 p-4 md:p-10 bg-[#F6F6F6]'>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <h2 className='uppercase text-center text-xl md:text-2xl font-bold'>Rate us!</h2>
                    <div className='text-center mt-4 md:mt-5'>
                        <div className="rating space-x-2 mb-4 md:mb-10 text-center">
                            <input value={1} {...register("rating", { required: true })} type="radio" name="rating" className="w-8 h-8 mask mask-star-2 bg-orange-400" aria-label="1 star" />
                            <input value={2} {...register("rating", { required: true })} type="radio" name="rating" className="w-8 h-8 mask mask-star-2 bg-orange-400" aria-label="2 star" defaultChecked />
                            <input value={3} {...register("rating", { required: true })} type="radio" name="rating" className="w-8 h-8 mask mask-star-2 bg-orange-400" aria-label="3 star" />
                            <input value={4} {...register("rating", { required: true })} type="radio" name="rating" className="w-8 h-8 mask mask-star-2 bg-orange-400" aria-label="4 star" />
                            <input value={5} {...register("rating", { required: true })} type="radio" name="rating" className="w-8 h-8 mask mask-star-2 bg-orange-400" aria-label="5 star" />
                        </div>
                        {errors.rating && <span className='text-red-600'>This field is required</span>}
                    </div>
                    <div className='mb-4'>
                        <p className='mb-3 text-sm md:text-base'>Which recipe you liked most?</p>
                        <input className='w-full py-3 px-4 md:py-5 md:px-6 rounded-lg border border-gray-300' {...register('recipe', { required: true })} type="text" placeholder='Recipe you liked most' id="" />
                        {errors.name && <span className='text-red-600'>This field is required</span>}
                    </div>
                    <div className='mb-4'>
                        <p className='mb-3 text-sm md:text-base'>Do you have any suggestion for us?</p>
                        <input className='w-full py-3 px-4 md:py-5 md:px-6 rounded-lg border border-gray-300' {...register('suggestion', { required: true })} type="text" placeholder='Suggestion' id="" />
                        {errors.name && <span className='text-red-600'>This field is required</span>}
                    </div>
                    <div className='mb-4'>
                        <p className='mb-3 text-sm md:text-base'>Kindly express your care in a short way.</p>
                        <textarea {...register('review', { required: true })} className='w-full h-[150px] md:h-[200px] py-3 px-4 md:py-4 md:px-6 rounded-lg border border-gray-300' type="text" placeholder='Review in detail' id="" />
                        {errors.recipe && <span className='text-red-600'>This field is required</span>}
                    </div>
                    {errors.image && <span className='text-red-600'>This field is required</span>}
                    <button className='flex items-center text-white gap-2 font-medium bg-gradient-to-r from-[#b8a01f] to-[#b58130] py-3 px-5 rounded-lg text-sm md:py-2 md:px-4 md:text-base'>
                        Send Review <FaRocket />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddReview;