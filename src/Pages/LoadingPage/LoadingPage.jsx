import React from 'react';
import loadingImg from '../../assets/others/cupcake.gif'
const LoadingPage = () => {
    return (
        <div>
            <div className='flex flex-col items-center justify-center space-y-8 w-[600px]'>
                <img src={loadingImg} alt="" />
                <p className='uppercase text-4xl'>Welcome to bistro boss restaurant</p>
            </div>
        </div>
    );
};

export default LoadingPage;