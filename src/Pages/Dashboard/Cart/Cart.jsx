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
            <h3 className='text-[#D1A054] text-center font-medium text-sm md:text-base mb-4'>---My Cart---</h3>
            <h2 className='uppercase text-2xl md:text-3xl py-4 border-y-4 border-[#E8E8E8] w-max mx-auto mb-8 md:mb-14'>Wanna add more?</h2>
            <div className='mx-4 md:mx-16 lg:mx-[70px] xl:mx-32 p-4 md:p-10 bg-white'>
                <div className='grid grid-cols-2 md:grid-cols-3 items-center justify-between mb-4 md:mb-8 gap-4 md:gap-8'>
                    <h2 className='md:text-xl font-semibold'>Total Orders: {cart.length}</h2>
                    <h2 className='justify-self-end md:justify-self-autotext-lg md:text-xl font-semibold'>Total price: ${totalPrice}</h2>
                    {cart.length > 0 ? (
                        <Link className='justify-self-end col-span-2 md:col-span-1' to={'/dashboard/payment'}>
                            <button className='bg-[#D1A054] text-sm md:text-base text-white py-2 px-4 rounded-lg font-semibold '>Pay</button>
                        </Link>
                    ) : (
                        <button disabled className='bg-[#D1A054] justify-self-end col-span-2 md:col-span-1 opacity-60 cursor-not-allowed text-white py-2 px-4 rounded-lg font-semibold text-lg'>Pay</button>
                    )}
                </div>
                
                {/* The table container is removed because the table now fits the screen */}
                <div className='overflow-x-auto'>
                <table className="table w-full">
                    <thead className='uppercase bg-[#D1A054] text-white text-center'>
                        <tr>
                            <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base"></th>
                            <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base">Item Image</th>
                            <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base">Item Name</th>
                            <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base">Price</th>
                            <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base">Action</th>
                        </tr>
                    </thead>
                    <tbody className='text-center'>
                        {cart.map((item, idx) => (
                            <tr className='text-xs md:text-base' key={item._id}>
                                <td className="">{idx + 1}</td>
                                <td className="">
                                  <img className='w-10 h-8 md:w-16 md:h-14 rounded-md md:ml-4 lg:ml-10' src={item.image} alt={item.name} />
                                </td>
                                <td className="">{item.name}</td>
                                <td className="">${item.price}</td>
                                <td className="p-1 md:p-4 text-white">
                                  <button onClick={() => handleDeleteCart(item._id)} className='bg-red-600 px-[6px] py-[6px] rounded-md'>
                                      <FaTrash/>
                                  </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                </div>
            </div>
        </div>
    );
};

export default Cart;