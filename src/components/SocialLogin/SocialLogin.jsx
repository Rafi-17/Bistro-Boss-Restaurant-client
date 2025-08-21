import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';
import { TiSocialFacebook } from 'react-icons/ti';
import useAuth from '../../hooks/useAuth';
import Swal from 'sweetalert2';
import { useLocation, useNavigate } from 'react-router-dom';
import useAxiosPublic from '../../hooks/useAxiosPublic';
import auth from '../../firebase/firebase.init';

const SocialLogin = () => {
    const {googleLogin} = useAuth();
    const navigate = useNavigate();
    const axiosPublic = useAxiosPublic();
    const location = useLocation();
    const from = location?.state || '/';
    const handleGoogleLogin=()=>{
        googleLogin()
        .then(async(res)=>{
            await auth.currentUser.reload();
            // console.log(res.user);
            const userInfo={
                name:res.user?.displayName,
                email:res.user?.email
            }
            axiosPublic.post('/users',userInfo)
            .then(()=>{
                // console.log(res.data);
            })
            Swal.fire({
                title: "Great!",
                text: "Logged In Successfully",
                icon: "success"
            });
            navigate(from);
        })
        .catch(error=>console.log(error))
    }
    return (
        <div className='flex justify-center gap-8 mt-5'>
            <span className='rounded-full bg-none border-[#444444] border-[2px] p-2 '><TiSocialFacebook className='text-lg'/></span>
            <span onClick={handleGoogleLogin} className='rounded-full cursor-pointer bg-none border-[#444444] border-[2px] p-2'><FaGoogle /></span>
            <span className='rounded-full bg-none border-[#444444] border-[2px] p-2'><FaGithub/></span>
        </div>
    );
};

export default SocialLogin;