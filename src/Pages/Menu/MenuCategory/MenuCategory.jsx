import React from 'react';
import MenuItem from '../../../Shared/MenuItem/MenuItem';
import Cover from '../../../Shared/Cover/Cover';
import { Link } from 'react-router-dom';

const MenuCategory = ({items, title, coverImg, subTitle}) => {
    return (
        <div className='pt-12'>
            {title && <Cover img={coverImg} title={title} subTitle={subTitle}></Cover>}
            <div className="
                container mx-auto px-4
                grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 mt-16
            ">
                {
                    items.map(item=><MenuItem key={item._id} item={item}></MenuItem>)
                }
            </div>
            <div className='text-center'>
                <Link to={`/order/${title}`}>
                    <button className="
                        hover:bg-black hover:text-white uppercase border-b-2 rounded-lg border-black 
                        font-medium py-3 px-4 text-sm
                        md:py-5 md:px-6 md:text-base
                    ">
                        Order Your Favourite Food
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default MenuCategory;