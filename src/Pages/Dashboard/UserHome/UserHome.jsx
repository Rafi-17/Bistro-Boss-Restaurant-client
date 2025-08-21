import React from 'react';
import { FaCalendar, FaShoppingCart, FaStar, FaUtensils, FaWallet } from 'react-icons/fa';
import useAuth from '../../../hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hooks/useAxiosSecure';

const UserHome = () => {
    const {user} =  useAuth();
    const axiosSecure = useAxiosSecure();
    const {data:userStats={}} = useQuery({
        queryKey: ['user-stats',user?.email],
        queryFn: async()=>{
            const res = await axiosSecure.get(`user-stats?email=${user?.email}`)
            return res.data
        }
    })
    return (
        <div className='px-7 py-12'>
            <h2 className='uppercase text-3xl mb-6'>Hi, welcome back!</h2>
            <div className='flex gap-5'>
                <div className='w-1/3 h-[125px] flex justify-center items-center gap-5 bg-gradient-to-r from-[rgba(187,52,245,1)] to-[rgba(252,219,255,1)] rounded-lg text-white'>
                    <p className='text-4xl'><FaWallet/></p>
                    <div>
                        <p className='font-bold text-3xl'>{userStats?.menu}</p>
                        <p className='text-xl'>Menu</p>
                    </div>
                </div>
                <div className='w-1/3 h-[125px] flex justify-center items-center gap-5 bg-gradient-to-r from-[rgba(211,162,86,1)] to-[rgba(253,232,192,1)] rounded-lg text-white'>
                    <p className='text-4xl'><FaShoppingCart/></p>
                    <div>
                        <p className='font-bold text-3xl'>{userStats?.carts}</p>
                        <p className='text-xl'>Cart</p>
                    </div>
                </div>
                <div className='w-1/3 h-[125px] flex justify-center items-center gap-5 bg-gradient-to-r from-[rgba(254,72,128,1)] to-[rgba(254,205,233,1)] rounded-lg text-white'>
                    <p className='text-4xl'><FaUtensils/></p>
                    <div>
                        <p className='font-bold text-3xl'>{userStats?.categories}</p>
                        <p className='text-xl'>Category</p>
                    </div>
                </div>
                
            </div>
            <div className='flex mt-8 h-[400px]'>
                    <div className='w-1/2 flex border-r-[3px] border-[rgba(209,160,84,1)] flex-col justify-center items-center bg-[rgba(255,237,213,1)]'>
                        <p className='w-[180px] h-[180px] bg-white border-[3px] border-[rgba(209,160,84,1)] rounded-full'></p>
                        <p className='text-3xl mt-8'>{user.displayName}</p>
                    </div>
                    <div className='w-1/2 bg-[rgba(254,249,195,1)] space-y-2 px-24 py-20'>
                        <h3 className='uppercase mb-6 text-2xl font-semibold'>Your activities</h3>
                        <p className='flex gap-1 font-medium items-center uppercase text-[rgba(0,136,254,1)]'><FaShoppingCart/> Orders: {userStats?.orders}</p>
                        <p className='flex gap-1 font-medium items-center uppercase text-[rgba(0,196,161,1)]'><FaStar/> Reviews: {userStats?.reviews}</p>
                        <p className='flex gap-1 font-medium items-center uppercase text-[rgba(255,187,40,1)]'><FaCalendar/> Bookings: {userStats?.bookings}</p>
                        <p className='flex gap-1 font-medium items-center uppercase text-[rgba(255,128,66,1)]'><FaWallet/> Payment: {userStats?.payments}</p>
                    </div>
                </div>
        </div>
    );
};

export default UserHome;