import React from 'react';
import MenuItem from '../../../Shared/MenuItem/MenuItem';
import Cover from '../../../Shared/Cover/Cover';
import { Link } from 'react-router-dom';

const MenuCategory = ({items, title, coverImg}) => {
    return (
        <div className='pt-12'>
            {title && <Cover img={coverImg} title={title}></Cover>}
            <div className="grid md:grid-cols-2 gap-6 mb-6 mt-16">
                {
                    items.map(item=><MenuItem key={item._id} item={item}></MenuItem>)
                }
            </div>
            <div className='text-center'>
                <Link to={`/order/${title}`}>
                <button className="hover:bg-black hover:text-white uppercase border-b-2 rounded-lg border-black py-5 px-6 text-sm font-medium">Order Your Favourite Food</button></Link>
            </div>
        </div>
    );
};

export default MenuCategory;