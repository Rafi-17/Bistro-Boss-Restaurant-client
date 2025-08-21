import React from 'react';
import errorImg from '../../assets/404.gif'
import { FaHome } from 'react-icons/fa';
import { Link } from 'react-router-dom';
const ErrorPage = () => {
    return (
        <div className='flex flex-col justify-center items-center min-h-screen'>
            <img className='w-[45%]' src={errorImg} alt="" />
            <Link to={'/'}><button className='flex items-center bg-gradient-to-r from-[rgba(131,93,35,1)] to-[rgba(181,129,48,1)] py-[6px] px-2 text-white text-sm font-medium mt-8 gap-1'>Back To Home <FaHome/></button></Link>
        </div>
    );
};

export default ErrorPage;