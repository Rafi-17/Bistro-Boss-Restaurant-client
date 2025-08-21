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
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure><img className="h-[240px] w-[350px]" src={image}alt="Shoes"/></figure>
      <p className="bg-slate-900 text-white absolute right-1  mr-4 mt-4 px-4 py-2 rounded-md">${price}</p>
      <div className="card-body px-10">
        <h2 className="card-title mx-auto">{name}</h2>
        <p className="text-[#737373] text-sm">{recipe}</p>
        <div className="card-actions justify-end">
          <button onClick={handleAddToCart} className="hover:bg-black text-[17px] mx-auto font-medium text-[#BB8506] border-[#BB8506] px-6 py-4 bg-[#E8E8E8] border-b-[3px] rounded-b-lg uppercase">Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
