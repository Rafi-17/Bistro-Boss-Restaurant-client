import React, { useEffect, useState } from 'react';
import authBG from '../../assets/others/authentication.png'
import regImg from '../../assets/others/authentication2.png'
import { TiSocialFacebook } from "react-icons/ti"
import { FaFacebook, FaGithub, FaGoogle } from 'react-icons/fa';
import { IoIosReturnLeft } from 'react-icons/io';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import Swal from 'sweetalert2';
import { LoadCanvasTemplate, loadCaptchaEnginge, validateCaptcha } from 'react-simple-captcha';
import SocialLogin from '../../components/SocialLogin/SocialLogin';
const Login = () => {
    const [disabled, setDisabled]=useState(true);
    const {loginUser} = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location?.state || '/';
    useEffect(()=>{
        loadCaptchaEnginge(6);
    },[])
    const handleValidateCaptcha=e=>{
        if (e.target.value.length === 6) {
            if (validateCaptcha(e.target.value)) {
                setDisabled(false);
            } else {
                setDisabled(true);
            }
        }
        else{
            setDisabled(true);
        }
    }
    const handleSubmit=e=>{
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries())
        loginUser(data.email, data.password)
        .then(()=>{
            Swal.fire({
                title: "Great!",
                text: "Logged In Successfully",
                icon: "success"
            });
            navigate(from);
        })
    }
    return (
        <div style={{ backgroundImage: `url('${authBG}')` }} className='py-2 px-2'>
            <Link to={'/'}><span className='text-5xl text-[#D1A054] group relative cursor-pointer'><IoIosReturnLeft />
                <span className='text-[#D1A054] text-sm absolute hidden group-hover:flex pointer-events-none cursor-none'>Return to home</span>
            </span></Link>
            <div className='flex flex-row-reverse gap-20 mx-36 my-20 shadow-[10px_10px_10px_10px_rgba(0,0,0,0.25)] pt-12 pb-16 px-32'>
                <div className='w-1/2'>
                    <div className='mb-10'>
                        <h2 className='text-center text-3xl font-bold'>Login</h2>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className='mb-3 font-medium text-sm'>
                            <p className='mb-2'>Email</p>
                            <input  className='w-full px-5 py-3 rounded-lg border placeholder:text-xs' type="email" name="email" placeholder='Type here' />
                        </div>
                        <div className='mb-5 font-medium text-sm'>
                            <p className='mb-2'>Password</p>
                            <input  className='w-full px-5 py-3 rounded-lg border placeholder:text-xs' type="password" name="password" placeholder='Type here' />
                        </div>
                        <div className='mb-3 font-medium text-sm'>
                            <LoadCanvasTemplate />
                            <input onChange={handleValidateCaptcha} className='w-full mt-2 px-5 py-3 rounded-lg border placeholder:text-xs' type="text" name="captcha" placeholder='Type the abovr captcha here' /> 
                        </div>
                        <input disabled={disabled} className={`${disabled ? 'opacity-70 cursor-not-allowed' : 'opacity-100 cursor-pointer'} text-sm w-full bg-[#D1A054] py-3 rounded-lg`} type="submit" value="Sign In" />
                    </form>
                    <p className='text-[#D1A054] text-xs text-center mt-4 mb-3'>New here? <Link className='font-semibold' to={'/register'}>Create a new account</Link></p>
                    <p className='text-xs text-center'>Or sign in with</p>
                    <SocialLogin></SocialLogin>
                </div>
                <div className='w-1/2 mx-auto flex flex-col items-center justify-center'>
                    <img className='' src={regImg} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Login;