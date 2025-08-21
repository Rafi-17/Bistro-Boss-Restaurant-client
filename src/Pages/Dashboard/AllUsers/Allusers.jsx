import React from 'react';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import { FaTrash, FaUser } from 'react-icons/fa';
import Swal from 'sweetalert2';

const Allusers = () => {
    const axiosSecure = useAxiosSecure();
    const {data:users, refetch} = useQuery({
        queryKey:['users'],
        queryFn:async()=>{
            const res = await axiosSecure.get('/users')
            return res.data;
        }
    })
    const handleDeleteUser=id=>{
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
                axiosSecure.delete(`/users/${id}`)
                .then(res=>{
                    if(res.data.deletedCount>0){
                        Swal.fire({
                        title: "Deleted!",
                        text: "User has been deleted.",
                        icon: "success"
                        });
                        refetch();
                    }
                })
            }
        });
    }
    const handleUpdateRole=user=>{
        axiosSecure.patch(`/users/admin/${user._id}`)
        .then(res=>{
            if(res.data.modifiedCount>0){
                refetch();
                Swal.fire({
                    position:"top-end",
                    text: `${user.name} is an admin now`,
                    icon: "success",
                    showConfirmButton:false,
                    timer: 1500
                });
            }
        })
    }
    return (
        <div className='pt-8 bg-[#F6F6F6] min-h-screen'>
                    <h3 className='text-[#D1A054] text-center font-medium text-sm mb-4'>---How many??---</h3>
                    <h2 className='uppercase text-3xl py-4 border-y-4 border-[#E8E8E8] w-max mx-auto mb-14'>MANAGE ALL USERS</h2>
                    <div className='mx-4 md:mx-16 xl:mx-32 p-10 bg-white'>
                        <div className='mb-8'>
                            <h2 className='text-2xl font-semibold'>Total Users: {users?.length}</h2>
                        </div>
                        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                        <table className="table">
                            {/* head */}
                            <thead className='uppercase bg-[#D1A054] text-white'>
                            <tr>
                                <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base"></th>
                                <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base">Name</th>
                                <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base">Email</th>
                                <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base">Role</th>
                                <th className="p-1 md:p-4 text-xs md:text-sm lg:text-base">Action</th>
                            </tr>
                            </thead>
                            <tbody>
                            {
                                users?.map((user,idx)=>(
                                    <tr className='text-xs md:text-base h-16' key={user._id}>
                                        <th className="p-1 md:p-4">{idx+1}</th>
                                        <td className="p-1 md:p-4">{user.name}</td>
                                        <td className="p-1 md:p-4">{user.email}</td>
                                        <td className='cursor-pointer mt-2 p-1 md:p-4'>
                                            {user.role==='admin' ? <span className='text-[#D1A054]'>Admin</span> : <button onClick={()=>handleUpdateRole(user)} className='bg-[#D1A054] text-white ml-1 py-[6px] px-2  inline-block rounded-md'><FaUser/></button>}
                                        </td>
                                        <td className='cursor-pointer p-1 md:p-4 flex flex-col items-center justify-center  text-white'><button onClick={()=>handleDeleteUser(user._id)} className='bg-red-600 px-[6px] py-[6px] rounded-md'><FaTrash/></button></td>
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

export default Allusers;