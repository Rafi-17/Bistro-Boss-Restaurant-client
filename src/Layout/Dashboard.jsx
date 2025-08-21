import React, { useEffect, useState } from 'react';
import { FaBook, FaCalendar, FaEnvelope, FaHome, FaLock, FaShoppingCart, FaUsers, FaUtensils, FaWallet } from 'react-icons/fa';
import { FaBookBookmark, FaMessage, FaXmark } from 'react-icons/fa6';
import { IoMdMenu } from 'react-icons/io';
import { NavLink, Outlet } from 'react-router-dom';
import useAdmin from '../hooks/useAdmin';
import useCart from '../hooks/useCart';
import './Dashboard.css'

const Dashboard = () => {
    const [cart] = useCart();
    const [isAdmin] = useAdmin();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };
    useEffect(() => {
    const handleResize = () => {
        // This check is the key
        if (window.innerWidth >= 1024) {
            setIsSidebarOpen(false);
        }
    };

    // Listen for window resize events
    window.addEventListener('resize', handleResize);

    // Initial check on mount
    handleResize();

    // Cleanup the event listener on component unmount
    return () => {
        window.removeEventListener('resize', handleResize);
    };
}, []);

    const navItems = (
        <ul className='p-2 text-xs font-medium'>
            {isAdmin ? (
                <>
                    <li className='mb-4'><NavLink to={'/dashboard/adminHome'} className={({ isActive, isPending }) => `flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`} end><FaHome />ADMIN HOME</NavLink></li>
                    <li className='mb-4'><NavLink to={'/dashboard/addItems'} className={({ isActive, isPending }) => `flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaUtensils />ADD ITEMS</NavLink></li>
                    <li className='mb-4'><NavLink to={'/dashboard/manageItems'} className={({ isActive, isPending }) => `flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><IoMdMenu />MANAGE ITEMS</NavLink></li>
                    <li className='mb-4'><NavLink to={'/dashboard/manageBooking'} className={({ isActive, isPending }) => `flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaBook />MANAGE BOOKINGS</NavLink></li>
                    <li className='mb-4'><NavLink to={'/dashboard/users'} className={({ isActive, isPending }) => `flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaUsers />ALL USERS</NavLink></li>
                </>
            ) : (
                <>
                    <li className='mb-4'><NavLink to={'/dashboard/userHome'} className={({ isActive, isPending }) => `flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`} end><FaHome />USER HOME</NavLink></li>
                    <li className='mb-4'><NavLink to={'/dashboard/reservation'} className={({ isActive, isPending }) => `flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaCalendar />RSERVATION</NavLink></li>
                    <li className='mb-4'><NavLink to={'/dashboard/paymentHistory'} className={({ isActive, isPending }) => `flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaWallet />PAYMENT HISTORY</NavLink></li>
                    <li className='mb-4'><NavLink to={'/dashboard/cart'} className={({ isActive, isPending }) => `flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaShoppingCart />MY CART({cart?.length})</NavLink></li>
                    <li className='mb-4'><NavLink to={'/dashboard/addReview'} className={({ isActive, isPending }) => `flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaMessage />ADD REVIEW</NavLink></li>
                    <li className='mb-4'><NavLink to={'/dashboard/booking'} className={({ isActive, isPending }) => `flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-white" : ""}`}><FaBookBookmark /> MY BOOKING</NavLink></li>
                </>
            )}
            <span><hr /></span>
            <ul className='p-2 text-xs font-medium'>
                <li className='my-4'><NavLink to={'/'} className='flex items-center gap-2'><FaHome />HOME</NavLink></li>
                <li className='mb-4'><NavLink to={'/menu'} className='flex items-center gap-2'><IoMdMenu />MENU</NavLink></li>
                <li className='mb-4'><NavLink to={'/shop'} className='flex items-center gap-2'><FaLock />SHOP</NavLink></li>
                <li className='mb-4'><NavLink to={'/contact'} className='flex items-center gap-2'><FaEnvelope />CONTACT</NavLink></li>
            </ul>
        </ul>
    );

    return (
        <div className='lg:flex relative'>
            {/* Hamburger menu button for small screens */}
            <div className='lg:hidden p-4'>
                <button onClick={toggleSidebar}>
                    <IoMdMenu className='text-xl md:text-3xl' />
                </button>
            </div>
            
            {/* Conditional overlay for mobile */}
            {isSidebarOpen && (
                <div className="fixed inset-0 bg-black opacity-50 z-20 dashboard-overlay" onClick={toggleSidebar}></div>
            )}

            {/* Sidebar content */}
            <div
                className={`
                    w-[240px] min-h-screen bg-[#D1A054]
                    transform transition-transform duration-300 ease-in-out
                    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                    fixed top-0 left-0 z-30
                    pt-4 lg:pt-8 px-5
                    lg:static lg:translate-x-0
                    lg:block
                `}
            >
                {isSidebarOpen && (
                    <button onClick={toggleSidebar} className="absolute top-4 right-4 text-xl">
                        <FaXmark />
                    </button>
                )}
                <div className="flex flex-col items-center justify-center mb-12 mt-8">
                    <p className="font-sans text-xl font-extrabold tracking-tighter text-[#3D3020] md:text-3xl">BISTRO BOSS</p>
                    <p className="font-sans text-sm font-normal tracking-[0.6em] ml-3 text-[#3D3020] uppercase md:text-base">RESTAURANT</p>
                </div>
                {navItems}
            </div>

            {/* Main content */}
            <div className='w-full'>
                <Outlet />
            </div>
        </div>
    );
};

export default Dashboard;