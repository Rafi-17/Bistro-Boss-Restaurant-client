import React, { useEffect } from 'react';
import Cover from '../../../Shared/Cover/Cover';
import menuImg from '../../../assets/menu/banner3.jpg'
import dessertImg from '../../../assets/menu/dessert-bg.jpeg'
import pizzaImg from '../../../assets/menu/pizza-bg.jpg'
import saladImg from '../../../assets/menu/salad-bg.jpg'
import soupImg from '../../../assets/menu/soup-bg.jpg'
import useMenu from '../../../hooks/useMenu';
import SectionTitle from '../../../components/SectionTitle/SectionTitle';
import MenuCategory from '../MenuCategory/MenuCategory';
const Menu = () => {
    useEffect(()=>{
        document.title='Bistro | Menu'
    },[])
    const [menu]= useMenu();
    const dessert=menu.filter(item=>item.category==='dessert'); 
    const soup=menu.filter(item=>item.category==='soup'); 
    const salad=menu.filter(item=>item.category==='salad'); 
    const pizza=menu.filter(item=>item.category==='pizza'); 
    const offered=menu.filter(item=>item.category==='offered'); 
    return (
        <div className='px-0'>
            {/* <Helmet>
                <title>Bistro | Menu</title>
            </Helmet> */}
            <Cover img={menuImg} title={"Our Menu"}></Cover>
            {/* Main Cover */}
            <SectionTitle subHeading={"Don't Miss"} heading={"Today's Offer"}></SectionTitle>
            {/* Offered menu items */}
            <MenuCategory items={offered}></MenuCategory>
            {/* dessert menu items */}
            <MenuCategory items={dessert} title={"desserts"} coverImg={dessertImg}></MenuCategory>
            {/* pizza menu items */}
            <MenuCategory items={pizza} title={"pizza"} coverImg={pizzaImg}></MenuCategory>
            {/* salad menu items */}
            <MenuCategory items={salad} title={"salads"} coverImg={saladImg}></MenuCategory>
            {/* soup menu items */}
            <MenuCategory items={soup} title={"soup"} coverImg={soupImg}></MenuCategory>
            
        </div>
    );
};

export default Menu;