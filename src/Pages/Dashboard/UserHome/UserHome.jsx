    import React from 'react';
    import { FaCalendar, FaShoppingCart, FaStar, FaUtensils, FaWallet } from 'react-icons/fa';
    import useAuth from '../../../hooks/useAuth';
    import { useQuery } from '@tanstack/react-query';
    import useAxiosSecure from '../../../hooks/useAxiosSecure';
    import { Swiper, SwiperSlide } from "swiper/react";
    import { Pagination } from "swiper/modules";
    import "swiper/css";
    import "swiper/css/pagination";
    import './UserHome.css'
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
            <div className='px-7 md:py-12'>
                <h2 className='uppercase text-2xl md:text-3xl mb-6'>Hi, welcome back!</h2>
                {/* Stats Section - flex row on md screens, column on mobile */}
                {/* Mobile design with swiper */}
                <Swiper
                    slidesPerView={1} // Show one slide at a time for mobile
                    spaceBetween={10} // A small space between slides
                    centeredSlides={true} // Center the slides in the viewport
                    pagination={{
                        clickable: true,
                    }}
                    modules={[Pagination]}
                    className="mySwiper hide-on-md"
                    >
                    <SwiperSlide>
                        <div className='
                        w-full flex justify-center items-center gap-5 
                        bg-gradient-to-r from-[rgba(187,52,245,1)] to-[rgba(252,219,255,1)] 
                        rounded-lg text-white p-4 h-auto
                        '>
                        <p className='text-3xl'><FaWallet /></p>
                        <div>
                            <p className='font-bold text-xl'>{userStats?.menu}</p>
                            <p className='text-base'>Menu</p>
                        </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='
                        w-full flex justify-center items-center gap-5 
                        bg-gradient-to-r from-[rgba(211,162,86,1)] to-[rgba(253,232,192,1)] 
                        rounded-lg text-white p-4 h-auto
                        '>
                        <p className='text-3xl'><FaShoppingCart /></p>
                        <div>
                            <p className='font-bold text-xl'>{userStats?.carts}</p>
                            <p className='text-base'>Cart</p>
                        </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='
                        w-full flex justify-center items-center gap-5 
                        bg-gradient-to-r from-[rgba(254,72,128,1)] to-[rgba(254,205,233,1)] 
                        rounded-lg text-white p-4 h-auto
                        '>
                        <p className='text-3xl'><FaUtensils /></p>
                        <div>
                            <p className='font-bold text-xl'>{userStats?.categories}</p>
                            <p className='text-base'>Category</p>
                        </div>
                        </div>
                    </SwiperSlide>
                    </Swiper>
                <div className='hidden md:flex md:flex-row gap-5'>
                    {/* Stat Card 1 with responsive height */}
                    <div className='
                        w-full md:w-1/3 flex justify-center items-center gap-5 
                        bg-gradient-to-r from-[rgba(187,52,245,1)] to-[rgba(252,219,255,1)] 
                        rounded-lg text-white p-4 h-auto md:h-[125px]
                    '>
                        <p className='text-3xl md:text-4xl'><FaWallet /></p>
                        <div>
                            <p className='font-bold text-xl md:text-3xl'>{userStats?.menu}</p>
                            <p className='text-base md:text-xl'>Menu</p>
                        </div>
                    </div>
                    {/* Stat Card 2 with responsive height */}
                    <div className='
                        w-full md:w-1/3 flex justify-center items-center gap-5 
                        bg-gradient-to-r from-[rgba(211,162,86,1)] to-[rgba(253,232,192,1)] 
                        rounded-lg text-white p-4 h-auto md:h-[125px]
                    '>
                        <p className='text-3xl md:text-4xl'><FaShoppingCart /></p>
                        <div>
                            <p className='font-bold text-xl md:text-3xl'>{userStats?.carts}</p>
                            <p className='text-base md:text-xl'>Cart</p>
                        </div>
                    </div>
                    {/* Stat Card 3 with responsive height */}
                    <div className='
                        w-full md:w-1/3 flex justify-center items-center gap-5 
                        bg-gradient-to-r from-[rgba(254,72,128,1)] to-[rgba(254,205,233,1)] 
                        rounded-lg text-white p-4 h-auto md:h-[125px]
                    '>
                        <p className='text-3xl md:text-4xl'><FaUtensils /></p>
                        <div>
                            <p className='font-bold text-xl md:text-3xl'>{userStats?.categories}</p>
                            <p className='text-base md:text-xl'>Category</p>
                        </div>
                    </div>
                </div>
                
                {/* User Info and Activities Section - flex row on md screens, column on mobile */}
                <div className='flex flex-col md:flex-row mt-8 h-auto'>
                    <div className='w-full md:w-1/2 flex flex-col justify-center items-center bg-[rgba(255,237,213,1)] py-4 px-8 md:p-12 border-b-[3px] md:border-r-[3px] border-[rgba(209,160,84,1)]'>
                        <p className='w-24 h-24 md:w-40 md:h-40 bg-white border-[3px] border-[rgba(209,160,84,1)] rounded-full'></p>
                        <p className='text-2xl md:text-3xl mt-4 md:mt-8'>{user?.displayName}</p>
                    </div>
                    <div className='w-full md:w-1/2 bg-[rgba(254,249,195,1)] space-y-2 py-4 px-8 md:px-24 md:py-20'>
                        <h3 className='uppercase mb-3 md:mb-6 text-xl md:text-2xl font-semibold'>Your activities</h3>
                        <p className='flex gap-1 font-medium items-center uppercase text-[rgba(0,136,254,1)] text-sm md:text-base'><FaShoppingCart /> Orders: {userStats?.orders}</p>
                        <p className='flex gap-1 font-medium items-center uppercase text-[rgba(0,196,161,1)] text-sm md:text-base'><FaStar /> Reviews: {userStats?.reviews}</p>
                        <p className='flex gap-1 font-medium items-center uppercase text-[rgba(255,187,40,1)] text-sm md:text-base'><FaCalendar /> Bookings: {userStats?.bookings}</p>
                        <p className='flex gap-1 font-medium items-center uppercase text-[rgba(255,128,66,1)] text-sm md:text-base'><FaWallet /> Payment: {userStats?.payments}</p>
                    </div>
                </div>
            </div>
        );
    };

    export default UserHome;