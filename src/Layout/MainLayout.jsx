import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from '../Shared/Footer/Footer';
import Navbar from '../Shared/Navbar/Navbar';

const MainLayout = () => {
    const location = useLocation();
    let noNavFoot=false;
    if(location.pathname.includes('register') || location.pathname.includes('login')){
        noNavFoot=true;
    }
    return (
        <div>
            {noNavFoot || <Navbar></Navbar>}
            <Outlet></Outlet>
            {noNavFoot || <Footer></Footer>}
        </div>
    );
};

export default MainLayout;