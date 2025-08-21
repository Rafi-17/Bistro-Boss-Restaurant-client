import React from 'react';
import authBG from '../../assets/others/authentication.png'
import regImg from '../../assets/others/authentication2.png'
import { TiSocialFacebook } from "react-icons/ti"
import { FaFacebook, FaGithub, FaGoogle } from 'react-icons/fa';
import { useForm } from 'react-hook-form';
import { IoIosReturnLeft } from 'react-icons/io';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import auth from '../../firebase/firebase.init';
import Swal from 'sweetalert2';
import useAxiosPublic from '../../hooks/useAxiosPublic';
import SocialLogin from '../../components/SocialLogin/SocialLogin';
const Register = () => {
    const {createUser, updateUser} = useAuth();
    const navigate = useNavigate();
    const axiosPublic = useAxiosPublic();
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const onSubmit = data=>{
    console.log(data.name);
    createUser(data.email, data.password)
    .then(result=>{
        console.log(result.user);
        updateUser({displayName:data.name})
        .then(async()=>{
            await auth.currentUser.reload();
            const userInfo = {
                name: data.name,
                email: data.email
            }
            axiosPublic.post('/users',userInfo)
            .then(res=>{
                if(res.data.insertedId){
                    Swal.fire({
                        title: "Great!",
                        text: "Account Created Successfully",
                        icon: "success"
                    });
                    navigate('/');
                }
            })
        })
        .catch(error=>console.log(error))
    })
    .then(error=>{
        console.log(error);
    })
  }
    return (
        <div style={{ backgroundImage: `url('${authBG}')` }} className='py-2 px-2'>
            <Link to={'/'}><span className='text-5xl text-[#D1A054] group relative cursor-pointer'><IoIosReturnLeft />
                <span className='text-[#D1A054] text-sm absolute hidden group-hover:flex pointer-events-none cursor-none'>Return to home</span>
            </span></Link>
            <div className='flex flex-col-reverse lg:flex-row gap-8 md:gap-16 lg:gap-20 mx-1 md:mx-16 lg:mx-36 my-6 md:my-20 shadow-[10px_10px_10px_10px_rgba(0,0,0,0.25)] pt-8 md:pt-12 pb-12 md:pb-16 px-8 lg:px-32'>
                <div className='lg:w-1/2'>
                    <div className='mb-6 md:mb-10'>
                        <h2 className='text-center text-2xl md:text-3xl font-bold'>Sign Up</h2>
                    </div>
                    <form className='md:w-2/3 md:mx-auto lg:w-full lg:mx-0' onSubmit={handleSubmit(onSubmit)}>
                        <div className='mb-3 font-medium text-sm'>
                            <p className='mb-2'>Name</p>
                            <input {...register("name",{required:true})} className='w-full px-5 py-3 rounded-lg border placeholder:text-xs' type="text" name="name" placeholder='Type here' id="" />
                            {errors.name && <span className='text-red-600'>This field is required</span>}
                        </div>
                        <div className='mb-3 font-medium text-sm'>
                            <p className='mb-2'>Email</p>
                            <input {...register("email", {required:true})} className='w-full px-5 py-3 rounded-lg border placeholder:text-xs' type="email" name="email" placeholder='Type here' id="" />
                            {errors.email && <span className='text-red-600'>This field is required</span>}
                        </div>
                        <div className='mb-5 font-medium text-sm'>
                            <p className='mb-2'>Password</p>
                            <input {...register("password", {required:true, minLength:6})} className='w-full px-5 py-3 rounded-lg border placeholder:text-xs' type="password" name="password" placeholder='Type here' id="" />
                            {errors.password?.type==='required' && <span className='text-red-600'>This field is required</span>}
                            {errors.password?.type==='minLength' && <span className='text-red-600'>Password must be 6 characters</span>}
                        </div>
                        <input className='text-sm w-full py-3 bg-[#D1A054] rounded-lg text-white' type="submit" value="Sign Up" />
                    </form>
                    <p className='text-[#D1A054] text-xs text-center mt-4 mb-3'>Already registered? <Link className='font-semibold' to={'/login'}>Go to log in</Link></p>
                    <p className='text-xs text-center'>Or sign up with</p>
                    <SocialLogin></SocialLogin>
                </div>
                <div className='w-[80%] md:w-1/2 mx-auto flex flex-col items-center justify-center'>
                    <img className='' src={regImg} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Register;