import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import MenuItem from "../../../Shared/MenuItem/MenuItem";
import CommonButton from "../../../components/CommonButton/CommonButton";
import useMenu from "../../../hooks/useMenu";

const PopularMenu = () => {
    const [menu]= useMenu();
    const popular=menu.filter(item=>item.category==='popular'); 
    // const [menu, setMenu]= useState([]);
    // useEffect(()=>{
    //     fetch('menu.json')
    //     .then(res=>res.json())
    //     .then(data=>{
    //         const popularItems=data.filter(item=>item.category==='popular')
    //         setMenu(popularItems)
    //     })
    // },[])
    return (
        <section className="mb-12">
            <SectionTitle subHeading={"Popular Items"} heading={"From our menu"}></SectionTitle>
            <div className="grid md:grid-cols-2 gap-6 mb-6 px-8 lg:px-2">
                {
                    popular.map(item=><MenuItem key={item._id} item={item}></MenuItem>)
                }
            </div>
            <div className="text-center">
                <button className="hover:bg-black hover:text-white uppercase border-b-2 rounded-lg border-black py-5 px-6 text-sm font-medium">View full menu</button>
            </div>
        </section>
    );
};

export default PopularMenu;