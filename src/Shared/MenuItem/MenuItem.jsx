const MenuItem = ({ item }) => {
  const { name, image, price, recipe } = item;
  return (
    <div className="flex justify-between items-start space-x-4">
      {/* Image */}
      <img
        className="w-[65px] h-[50px] sm:h-[65px] rounded-r-[200px] rounded-bl-[200px]"
        src={image}
        alt={name}
      />
      <div className="flex-grow">
        <div className="flex items-center">
            <h3 className="uppercase text-[rgba(21,21,21,0.7)] text-xs sm:text-base lg:text-lg font-semibold">
                {name} <span className="hidden lg:inline"> --------------</span>
            </h3>
            {/* <div className="
                flex-grow border-b-2 border-dashed border-black mx-2 md:mx-4
            "></div> */}
        </div>
        <p className="text-[10px] sm:text-sm text-[#737373]">{recipe}</p>
      </div>

      <p className="text-[#BB8506] text-sm sm:text-base lg:text-lg">
        ${price}
      </p>
    </div>
  );
};

export default MenuItem;