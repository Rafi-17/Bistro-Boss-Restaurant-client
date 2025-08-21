import React from 'react';
import FoodCard from '../../../components/FoodCard/FoodCard';

import {Swiper, SwiperSlide} from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const OrderTab = ({items}) => {
  // console.log(items);

    return (
        <div className=''>
            
        <div className='grid md:grid-cols-2 lg:grid-cols-3 px-12 md:px-[72px] lg:px-32 gap-12 lg:gap-10'>
            {
                items.map(item=><FoodCard key={item._id} item={item}></FoodCard>)
            }
        </div>
        </div>
    );
};

export default OrderTab;