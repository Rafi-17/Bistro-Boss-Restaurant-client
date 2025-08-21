
const MenuItem = ({item}) => {
    const {name, image, price, recipe} =  item;
    return (
        <div className="flex space-x-4">
            <img className="w-[80px] h-[65px] md:h-[70px] lg:h-full rounded-r-[200px] rounded-bl-[200px]" src={image} alt="" />
            <div>
                <h3 className="uppercase">{name} ---------------</h3>
                <p className="text-sm text-[#737373]">{recipe}</p>
            </div>
            <p className="text-[#BB8506]">${price}</p>
        </div>
    );
};

export default MenuItem;