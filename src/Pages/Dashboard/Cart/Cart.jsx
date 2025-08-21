import React from 'react';
import useCart from '../../../hooks/useCart';
import { FaTrash } from 'react-icons/fa';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';

const Cart = () => {
    const [cart, refetch] = useCart();
    const axiosSecure = useAxiosSecure();
    const totalPrice = cart.reduce((sum,cur)=>{
        return sum+cur.price;
    },0);
    const handleDeleteCart=id=>{
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
            }).then((result) => {
            if (result.isConfirmed) {
                axiosSecure.delete(`/carts/${id}`)
                .then(res=>{
                    if(res.data.deletedCount>0){
                        Swal.fire({
                        title: "Deleted!",
                        text: "Your file has been deleted.",
                        icon: "success"
                        });
                        refetch();
                    }
                })
            }
        });
    }
    return (
        <div className='pt-8 bg-[#F6F6F6] min-h-screen'>
            <h3 className='text-[#D1A054] text-center font-medium text-sm mb-4'>---My Cart---</h3>
            <h2 className='uppercase text-3xl py-4 border-y-4 border-[#E8E8E8] w-max mx-auto mb-14'>Wanna add more?</h2>
            <div className='mx-32 p-10 bg-white'>
                <div className='flex items-center justify-between mb-8'>
                    <h2 className='text-2xl font-semibold'>Total Orders: {cart.length}</h2>
                    <h2 className='text-2xl font-semibold'>Total price: ${totalPrice}</h2>
                    {cart.length>0 ? <Link to={'/dashboard/payment'}><button className='bg-[#D1A054] text-white py-1 px-3 rounded-lg font-semibold text-lg'>Pay</button></Link>:
                    <button disabled className='bg-[#D1A054] opacity-60 cursor-not-allowed text-white py-1 px-3 rounded-lg font-semibold text-lg'>Pay</button>
                    }
                </div>
                <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                <table className="table">
                    {/* head */}
                    <thead className='uppercase bg-[#D1A054] text-white'>
                    <tr>
                        <th></th>
                        <th>Item Image</th>
                        <th>Item Name</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    {
                        cart.map((item,idx)=>(
                            <tr className='' key={item._id}>
                                <th>{idx+1}</th>
                                <td><img className='w-16 rounded-md h-14' src={item.image} alt="" /></td>
                                <td>{item.name}</td>
                                <td>${item.price}</td>
                                <td className='cursor-pointer flex flex-col items-center justify-center mt-2 text-white'><button onClick={()=>handleDeleteCart(item._id)} className='bg-red-600 px-[6px] py-[6px] rounded-md'><FaTrash/></button></td>
                            </tr>
                        ))
                    }
                    </tbody>
                </table>
    </div>
            </div>
        </div>
    );
};

export default Cart;