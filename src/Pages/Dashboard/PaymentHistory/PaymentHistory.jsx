import React from 'react';
import useAuth from '../../../hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hooks/useAxiosSecure';

const PaymentHistory = () => {
    const {user} = useAuth();
    const axiosSecure = useAxiosSecure();
    const {data:payments=[]} = useQuery({
        queryKey:['payments', user?.email],
        queryFn:async()=>{
            const res = await axiosSecure.get(`/payments/${user.email}`)
            return res.data
        }
    })
    console.log(payments);
    return (
            <div className='pt-8 bg-[#F6F6F6] min-h-screen'>
                        <h3 className='text-[#D1A054] text-center font-medium text-sm mb-4'>---At a Glance!---</h3>
                        <h2 className='uppercase text-3xl py-4 border-y-4 border-[#E8E8E8] w-max mx-auto mb-14'>Payment history</h2>
                        <div className='mx-32 p-10 bg-white'>
                            <div className='mb-8'>
                                <h2 className='text-2xl font-semibold'>Total Orders: {payments?.length}</h2>
                            </div>
                            <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                            <table className="table">
                                {/* head */}
                                <thead className='uppercase bg-[#D1A054] text-white text-center'>
                                <tr>
                                    <th>#</th>
                                    <th>Food Quantity</th>
                                    <th>Price</th>
                                    <th className='text-center'>Transaction ID</th>
                                    <th>Payment Date</th>
                                </tr>
                                </thead>
                                <tbody className='text-center'>
                                {
                                    payments?.map((payment,idx)=>(
                                        <tr className='' key={user._id}>
                                            <th>{idx+1}</th>
                                            <td className='text-center'>{payment.cartIds.length}</td>
                                            <td>{payment.price}</td>
                                            <td>{payment.transactionId}</td>
                                            <td>{payment.date.slice(0,10)}</td>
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

export default PaymentHistory;