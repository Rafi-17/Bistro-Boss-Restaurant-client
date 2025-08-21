import { Link, NavLink } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import { FaShoppingCart } from "react-icons/fa";
import useCart from "../../hooks/useCart";
import useAdmin from "../../hooks/useAdmin";
import { TiShoppingCart } from "react-icons/ti";
import { CgProfile } from "react-icons/cg";
import { ImMenu3 } from "react-icons/im";
import { useEffect, useRef, useState } from "react";


const NavBar = () => {
    const {user, logoutUser} = useAuth();
    const [isAdmin] = useAdmin();
    const [cart] = useCart();
    const [isTapped, setIsTapped] = useState(false);
    const timeoutRef = useRef(null); 
    
    const handleTap=()=>{
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        setIsTapped(true);
        timeoutRef.current = setTimeout(()=>{
            setIsTapped(false);
        },3000);
    }
    useEffect(()=>{
        return ()=>{
            if(timeoutRef.current){
                clearTimeout(timeoutRef.current)
            }
        }
    },[])
    const tooltipClasses = `
        text-white right-0 text-xs md:text-sm absolute hidden pointer-events-none cursor-none
        ${isTapped ? 'flex' : ''}  // Show on tap
        group-hover:flex       // Show on hover (for desktop)
    `;

    const handleLogout=()=>{
        logoutUser()
        .then(()=>{
            Swal.fire({
                title: "",
                text: "Logged out successfully",
                icon: "success"
            });
        })
    }

    const navItems = <>
        <li><NavLink className={({ isActive, isPending }) =>`flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-[rgba(238,255,37,1)]" : ""}`} to="/">Home</NavLink> </li>
        <li><NavLink className={({ isActive, isPending }) =>`flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-[rgba(238,255,37,1)]" : ""}`} to="/contactUs">Cotact us</NavLink> </li>
        {user && !isAdmin && <li> <NavLink className={``} to="/dashboard/userHome">Dashboard</NavLink> </li>}
        {user && isAdmin && <li> <NavLink className={``} to="/dashboard/adminHome">Dashboard</NavLink> </li>}
        <li> <NavLink className={({ isActive, isPending }) =>`flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-[rgba(238,255,37,1)]" : ""}`} to="/menu">Our Menu</NavLink> </li>
        <li> <NavLink className={({ isActive, isPending }) =>`flex items-center gap-2 ${isPending ? "pending" : ""} ${isActive ? "text-[rgba(238,255,37,1)]" : ""}`} to="/order/salad">Our Shop</NavLink> </li>
        {user && !isAdmin && <li> <NavLink to="/dashboard/cart">
            <button className="lg:flex hidden items-center space-x-1 bg-green-800 relative p-1 rounded-full text-xs shadow-lg"><TiShoppingCart className="text-lg"></TiShoppingCart><span className="badge absolute badge-sm text-black bg-red-600 py-0 px-[6px] top-3 -right-2 rounded-full badge-secondary text-[10px]">{cart?.length}</span></button>
        </NavLink> </li>}
    </>
    return (
        <div className="navbar text-white py-0 h-[35px] md:h-16 absolute top-0 z-10 bg-opacity-50 bg-[#15151580] max-w-screen-xl mx-auto">
            <div className="navbar-start w-[30px] md:w-[45%] lg:hidden">
                <div className="dropdown">
                    <label tabIndex={0} className="h-5 text-xl md:text-2xl text-white  lg:hidden">
                        {/* <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg> */}
                        <ImMenu3></ImMenu3>
                    </label>
                    <ul tabIndex={0} className=" dropdown-content text-xs font-semibold space-y-[6px] mt-6 -ml-1 p-2 pb-3 shadow-lg bg-[#15151580] bg-opacity-70 rounded-box w-max pr-20">
                        {navItems}
                    </ul>
                </div>
            
            </div>
            <div className="w-full flex items-center justify-between gap-6 md:gap-0 md:pl-10 lg:pl-0">
                <div className="flex flex-col items-center justify-center ml-2 md:ml-0 text-white" >
                    <p className="font-sans text-base/5 font-extrabold tracking-tighter md:text-2xl">BISTRO BOSS
                    </p>
                    <p className="font-sans text-[10px] font-normal tracking-[0.4em] md:tracking-[0.7em] ml-1 md:ml-3 uppercase">RESTAURANT</p>
                </div>
                <ul className="mx-auto hidden lg:flex gap-4 mr-10 text-xs font-bold py-0 menu-horizontal uppercase items-center px-1">
                    {navItems}
                </ul>
                <div className="flex">{
                    user? <>
                    {user && !isAdmin &&<NavLink to="/dashboard/cart">
                        <button className="flex lg:hidden items-center space-x-1 bg-green-800 relative p-1 rounded-full text-[10px] md:text-xs shadow-lg"><TiShoppingCart className="text-lg"></TiShoppingCart><span className="badge absolute badge-sm text-white bg-red-600 py-0 px-[6px] top-3 -right-2 rounded-full badge-secondary text-[8px] md:text-[10px]">{cart?.length}</span></button>
                    </NavLink>}
                    <button onClick={handleLogout} className="text-[10px] md:text-xs font-bold uppercase ml-4 lg:ml-0 mr-2">Sign out</button>
                    <span onClick={handleTap} className='text-[27px] text-white group relative cursor-pointer'><CgProfile />
                        <span className={tooltipClasses}>{user?.displayName}</span>
                    </span>
                    </>
                    :
                    <>
                        <Link to={'/login'}><button className="text-[10px] md:text-xs font-bold uppercase mr-2 border rounded-md py-1 px-2">Sign in</button></Link>
                        <Link to={'/register'}><button className="text-[10px] md:text-xs font-bold uppercase mr-2 border rounded-md py-1 px-2">Sign up</button></Link>
                    </>
                }</div>

            </div>
        </div>
    );
};

export default NavBar;