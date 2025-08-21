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
        <div className='px-0 mb-16'>
            {/* <Helmet>
                <title>Bistro | Menu</title>
            </Helmet> */}
            <Cover img={menuImg} title={"Our Menu"} subTitle={"Would you like to try a dish?"}></Cover>
            {/* Main Cover */}
            <SectionTitle subHeading={"Don't Miss"} heading={"Today's Offer"}></SectionTitle>
            {/* Offered menu items */}
            <MenuCategory items={offered}></MenuCategory>
            {/* dessert menu items */}
            <MenuCategory items={dessert} title={"desserts"} subTitle={"Indulge in our exquisite collection of sweet treats. Every dessert is a celebration of flavor, prepared to provide a perfect end to your meal."} coverImg={dessertImg}></MenuCategory>
            {/* pizza menu items */}
            <MenuCategory items={pizza} title={"pizza"} subTitle={"Craving a classic slice? Our handcrafted pizzas are made with fresh, locally sourced ingredients and baked to perfection in a wood-fired oven."} coverImg={pizzaImg}></MenuCategory>
            {/* salad menu items */}
            <MenuCategory items={salad} title={"salads"} subTitle={"A fresh and healthy start to your meal. Our salads are made with the crispest greens and vibrant, seasonal vegetables to delight your senses."} coverImg={saladImg}></MenuCategory>
            {/* soup menu items */}
            <MenuCategory items={soup} title={"soup"} subTitle={"Warm your soul with our comforting soups. Each bowl is a perfect blend of rich, savory ingredients, slow-cooked to bring out the deepest flavors."} coverImg={soupImg}></MenuCategory>
            
        </div>
    );
};

export default Menu;