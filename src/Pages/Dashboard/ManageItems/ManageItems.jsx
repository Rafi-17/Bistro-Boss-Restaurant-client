import React from 'react';
import useMenu from '../../../hooks/useMenu';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const ManageItems = () => {
    const axiosSecure = useAxiosSecure();
    const [menu, loading, refetch] = useMenu();
    const handleDeleteItem=id=>{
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
                axiosSecure.delete(`/menu/${id}`)
                .then(res=>{
                    // console.log(res.data);
                    if(res.data.deletedCount>0){
                        Swal.fire({
                        title: "Deleted!",
                        text: "Item has been deleted.",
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
            <h3 className='text-[#D1A054] text-center font-medium text-sm mb-4'>---Hurry Up---</h3>
            <h2 className='uppercase text-2xl md:text-3xl py-4 border-y-4 border-[#E8E8E8] w-max mx-auto mb-8 md:mb-14'>Manage all items</h2>
            <div className='mx-4 md:mx-16 xl:mx-32 p-4 md:p-10 bg-white'>
                {loading ? (
                    <span className="loading loading-spinner loading-xl"></span>
                ) : (
                    <>
                        <div className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold'>Total Items: {menu?.length}</h2>
                        </div>
                        <div className="rounded-box border border-base-content/5 bg-base-100 overflow-x-scroll">
                            <table className="table w-full">
                                {/* head */}
                                <thead className='uppercase bg-[#D1A054] text-white text-center text-sm md:text-base'>
                                    <tr>
                                        <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base"></th>
                                        <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base">Item Image</th>
                                        <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base">Item Name</th>
                                        <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base">Price</th>
                                        <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base">Action</th>
                                        <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {menu?.map((item, idx) => (
                                        <tr className='text-xs md:text-base h-16' key={item._id}>
                                            <th className="p-1 md:p-4">{idx + 1}</th>
                                            <td className="p-1 md:p-4">
                                                <img className='w-10 h-8 md:w-16 md:h-11 rounded-md' src={item.image} alt={item.name} />
                                            </td>
                                            <td className="p-1 md:p-4">{item.name}</td>
                                            <td className="p-1 md:p-4">${item.price}</td>
                                            <td className="p-1 md:p-4 text-white items-center justify-center gap-1 md:gap-2">
                                                <Link to={`/dashboard/updateItem/${item._id}`}>
                                                    <button className='bg-[#D1A054] py-1 px-2 rounded-md'>
                                                        <FaEdit />
                                                    </button>
                                                </Link>
                                                </td>
                                            <td className="p-1 md:p-4 text-white items-center justify-center gap-1 md:gap-2">
                                                <button onClick={() => handleDeleteItem(item._id)} className='bg-red-600 py-1 px-2 rounded-md'>
                                                    <FaTrash />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default ManageItems;