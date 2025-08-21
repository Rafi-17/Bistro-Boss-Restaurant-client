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
                        <h2 className='uppercase text-3xl py-4 border-y-4 border-[#E8E8E8] w-max mx-auto mb-14'>Manage all items</h2>
                        <div className='mx-32 p-10 bg-white'>
                            {
                                loading ? <span className="loading loading-spinner loading-xl"></span> :
                            
                            <>
                            <div className='mb-8'>
                                <h2 className='text-2xl font-semibold'>Total Items: {menu?.length}</h2>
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
                                    <th>Action</th>
                                </tr>
                                </thead>
                                <tbody>
                                {
                                    menu?.map((item,idx)=>(
                                        <tr className='' key={item._id}>
                                            <th>{idx+1}</th>
                                            <td><img className='w-16 h-11' src={item.image} alt="" /></td>
                                            <td>{item.name}</td>
                                            <td>${item.price}</td>
                                            <td className='cursor-pointer '>
                                                <Link to={`/dashboard/updateItem/${item._id}`}><button className='bg-[#D1A054] text-white ml-3 py-[7px] px-2  inline-block rounded-md'><FaEdit/></button></Link>
                                            </td>
                                            <td className='cursor-pointer flex flex-col items-center justify-center  text-white mt-2'><button onClick={()=>handleDeleteItem(item._id)} className='bg-red-600 px-[6px] py-[6px] rounded-md'><FaTrash/></button></td>
                                        </tr>
                                    ))
                                }
                                </tbody>
                            </table>
                </div>
                </>}
                        </div>
                    </div>
        );
};

export default ManageItems;