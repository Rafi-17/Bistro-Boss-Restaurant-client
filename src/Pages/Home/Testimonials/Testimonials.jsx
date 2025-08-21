import React, { useEffect, useState } from 'react';
import SectionTitle from '../../../components/SectionTitle/SectionTitle';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

import { Navigation } from 'swiper/modules';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';

const Testimonials = () => {

    const [reviews,setReviews]= useState([]);
    useEffect(()=>{
        fetch('http://localhost:5000/reviews')
        .then(res=>res.json())
        .then(data=>setReviews(data))
    },[])

    return (
        <div className='mb-28 px-8 md:px-8 lg:px-2 relative'>
            <SectionTitle heading={"Testimonials"} subHeading={"What Our Clients Say"}></SectionTitle>
            
            <Swiper navigation={{
                nextEl: '.swiper-button-next-custom',
                prevEl: '.swiper-button-prev-custom',}} 
                modules={[Navigation]} className="mySwiper">
                
                {
                    reviews.map(review=><SwiperSlide key={review._id}>
                        <div className='text-center mt-12'>
                        <div className="rating space-x-2">
                            <input type="radio" name={review?._id}readOnly checked={review?.rating===1} className="w-7 h-7 mask mask-star-2 bg-[#CD9003] " aria-label="1 star" />
                            <input type="radio" name={review?._id}readOnly checked={review?.rating===2} className="w-7 h-7 mask mask-star-2 bg-[#CD9003] " aria-label="2 star" />
                            <input type="radio" name={review?._id}readOnly checked={review?.rating===3} className="w-7 h-7 mask mask-star-2 bg-[#CD9003] " aria-label="3 star" />
                            <input type="radio" name={review?._id}readOnly checked={review?.rating===4} className="w-7 h-7 mask mask-star-2 bg-[#CD9003] " aria-label="4 star" />
                            <input type="radio" name={review?._id}readOnly checked={review?.rating===5} className="w-7 h-7 mask mask-star-2 bg-[#CD9003] " aria-label="5 star" />
                        </div>
                        </div>
                        <svg className='w-16 h-16 md:w-24 md:h-24 lg:w-32 lg:h-32 mx-auto my-12' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-32 0-32 0-72zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-32 0-32 0-72z"/></svg>
                        <p className='text-[#444444] max-w-4xl mx-auto'>{review?.details}</p>
                        <h4 className='text-[#CD9003] text-center font-semibold text-3xl mt-2'>{review?.name}</h4>
                    </SwiperSlide>)
                }
            </Swiper>
            <div className="
            swiper-button-prev-custom
            absolute top-1/2 -translate-y-1/2 z-10 cursor-pointer
            left-2 text-3xl md:left-4 md:text-5xl lg:left-8 lg:text-7xl
        ">
            <IoIosArrowBack className="hover:text-gray-900" />
        </div>
        <div className="
            swiper-button-next-custom 
            absolute top-1/2 -translate-y-1/2 z-10 cursor-pointer
            right-2 text-3xl md:right-4 md:text-5xl lg:right-8 lg:text-7xl
        ">
            <IoIosArrowForward className="hover:text-gray-900" />
        </div>

        </div>
    );
};

export default Testimonials;