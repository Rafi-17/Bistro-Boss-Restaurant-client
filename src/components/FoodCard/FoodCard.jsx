import React from "react";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import { useLocation, useNavigate } from "react-router-dom";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useCart from "../../hooks/useCart";

const FoodCard = ({item}) => {
  const {name, image, price, recipe, _id} =  item;
  const [,refetch] = useCart();
  const axiosSecure = useAxiosSecure();
  const {user} = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const handleAddToCart=()=>{
    if(user && user?.email){
      const cartItem ={
        menuId:_id,
        email:user?.email,
        name,
        image,
        price
      }
      axiosSecure.post('/carts',cartItem)
      .then(res=>{
        if(res.data.insertedId){
          Swal.fire({
            position:"top-end",
            text: `${name} added to your cart`,
            icon: "success",
            showConfirmButton:false,
            timer: 1500
          });
          refetch();
        }
      })
    }
    else{
      Swal.fire({
        title: "You are not Logged In",
        text: "Please log in to add to the cart",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, login!"
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/login',{state:location.pathname})
        }
      });
    }
  }
    
     return (
    <div className="
      card relative
      w-full md:max-w-[330px] mx-auto
      shadow-xl rounded-none
    ">
      <figure className="relative">
        <img
          className="w-full h-40 md:h-48 object-cover"
          src={image}
          alt={name}
        />
        <p className="
          bg-black bg-opacity-70 text-white absolute
          right-2 md:right-4 top-2 md:top-4 px-4 py-1 rounded-md text-sm
        ">
          ${price}
        </p>
      </figure>
      <div className="
        card-body px-4 py-4 md:px-8 md:py-8
        bg-gray-100 rounded-b-xl
      ">
        <h2 className="card-title h-7 mx-auto text-base md:text-xl font-bold mb-1">
          {name}
        </h2>
        <p className="text-[#737373] text-xs md:text-sm text-justify my-1">
          {recipe}
        </p>
        <div className="card-actions justify-center mt-2">
          <button
            onClick={handleAddToCart}
            className="
              text-sm md:text-base font-semibold text-[#BB8506]
              border-[#BB8506] px-4 md:px-6 py-2 md:py-4
              bg-[#E8E8E8] border-b-[3px] rounded-b-lg uppercase
              hover:bg-black hover:text-white transition-colors duration-300
            "
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
