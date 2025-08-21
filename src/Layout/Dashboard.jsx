import React from 'react';
import { FaBook, FaCalendar, FaEnvelope, FaHome, FaLock, FaShoppingCart, FaUsers, FaUtensils, FaWallet } from 'react-icons/fa';
import { FaBookBookmark, FaMessage } from 'react-icons/fa6';
import { IoMdMenu } from 'react-icons/io';
import { NavLink, Outlet } from 'react-router-dom';
import useAdmin from '../hooks/useAdmin';
import useCart from '../hooks/useCart';

const Dashboard = () => {
    const [cart] = useCart();
    const [isAdmin]= useAdmin();
    return (
        <div className='flex'>
            <div className='pt-8 px-5 w-[240px] min-h-screen bg-[#D1A054]'>
                <div className="flex flex-col items-center justify-center mb-12" >
                    <p className="font-sans text-xl font-extrabold tracking-tighter text-[#3D3020] md:text-3xl">BISTRO BOSS
                    </p>
                    <p className="font-sans text-sm font-normal tracking-[0.6em] ml-3 text-[#3D3020] uppercase md:text-base">RESTAURANT</p>
                </div>
                {
                    isAdmin ?
                    <>
                        <ul className='p-2 text-xs font-medium'>
                            <li className='mb-4'><NavLink to={'/dashboard/adminHome'} className={({ isActive, isPending }) =>`flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}end><FaHome/>ADMIN HOME</NavLink></li>
                            <li className='mb-4'><NavLink to={'/dashboard/addItems'} className={({ isActive, isPending }) =>`flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaUtensils/>ADD ITEMS</NavLink></li>
                            <li className='mb-4'><NavLink to={'/dashboard/manageItems'} className={({ isActive, isPending }) =>`flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><IoMdMenu/>MANAGE ITEMS</NavLink></li>
                            <li className='mb-4'><NavLink to={'/dashboard/manageBooking'} className={({ isActive, isPending }) =>`flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaBook/>MANAGE BOOKINGS</NavLink></li>
                            <li className='mb-4'><NavLink to={'/dashboard/users'} className={({ isActive, isPending }) =>`flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaUsers/>ALL USERS</NavLink></li>
                        </ul>
                    </>
                    :
                    <>
                        <ul className='p-2 text-xs font-medium'>
                            <li className='mb-4'><NavLink to={'/dashboard/userHome'} className={({ isActive, isPending }) =>`flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}end><FaHome/>USER HOME</NavLink></li>
                            <li className='mb-4'><NavLink to={'/dashboard/reservation'} className={({ isActive, isPending }) =>`flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaCalendar/>RSERVATION</NavLink></li>
                            <li className='mb-4'><NavLink to={'/dashboard/paymentHistory'} className={({ isActive, isPending }) =>`flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaWallet/>PAYMENT HISTORY</NavLink></li>
                            <li className='mb-4'><NavLink to={'/dashboard/cart'} className={({ isActive, isPending }) =>`flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaShoppingCart/>MY CART({cart?.length})</NavLink></li>
                            <li className='mb-4'><NavLink to={'/dashboard/addReview'} className={({ isActive, isPending }) =>`flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaMessage/>ADD REVIEW</NavLink></li>
                            <li className='mb-4'><NavLink to={'/dashboard/booking'} className={({ isActive, isPending }) =>`flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaBookBookmark/> MY BOOKING</NavLink></li>
                        </ul>
                    </>
                }
                
                <span><hr /></span>
                <ul className='p-2 text-xs font-medium'>
                    <li className='my-4'><NavLink to={'/'} className='flex items-center gap-2'><FaHome/>HOME</NavLink></li>
                    <li className='mb-4'><NavLink to={'/menu'} className='flex items-center gap-2'><IoMdMenu />MENU</NavLink></li>
                    <li className='mb-4'><NavLink to={'/shop'} className='flex items-center gap-2'><FaLock/>SHOP</NavLink></li>
                    <li className='mb-4'><NavLink to={'/contact'} className='flex items-center gap-2'><FaEnvelope/>CONTACT</NavLink></li>
                </ul>
            </div>
            <div className='w-full'>
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default Dashboard;