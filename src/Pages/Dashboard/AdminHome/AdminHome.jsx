import { useQuery } from '@tanstack/react-query';
import React, { useMemo } from 'react';
import { FaCalendar, FaProductHunt, FaShoppingCart, FaStar, FaTruck, FaUsers, FaWallet } from 'react-icons/fa';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Pie, PieChart, ResponsiveContainer, Legend } from 'recharts';
import { GiCook } from 'react-icons/gi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink'];
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'blue'];
const AdminHome = () => {
    const axiosSecure = useAxiosSecure();
    const { data: stats } = useQuery({
        queryKey: ['admin-stats'],
        queryFn: async () => {
            const res = await axiosSecure.get('/admin-stats')
            return res.data;
        }
    })
    const { data: chartData } = useQuery({
        queryKey: ['order-stats'],
        queryFn: async () => {
            const res = await axiosSecure.get('/order-stats')
            return res.data;
        }
    })

    const sortedChartData = useMemo(() => {
        if (!chartData) return [];
        return [...chartData].sort((a, b) => a._id.localeCompare(b._id));
    }, [chartData]);
    
    const sortedPieChartData = useMemo(() => {
        if (!chartData) return [];
        return chartData?.map(data => ({ name: data._id, value: data.totalRevenue }))
                         .sort((a, b) => a.name.localeCompare(b.name));
    }, [chartData]);
    
    //custom shape for bar chart
    const getPath = (x, y, width, height) => {
        return `M${x},${y + height}C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
        ${x + width / 2}, ${y}
        C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width}, ${y + height}
        Z`;
    };

    const TriangleBar = (props) => {
        const { fill, x, y, width, height } = props;
        return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
    };
    
    //custom shape for pie chart
    const RADIAN = Math.PI / 180;

    return (
        <div className='px-7 md:py-4 lg:py-12'>
            <h2 className='uppercase text-2xl md:text-3xl mb-6'>Hi, welcome back!</h2>
            {/* --- Stats Section --- */}
            {/* Mobile design with swiper */}
            <div className='md:hidden'>
                <Swiper slidesPerView={1} spaceBetween={10} centeredSlides={true} pagination={{ clickable: true }} modules={[Pagination]} className="mySwiper">
                    <SwiperSlide>
                        <div className='w-full flex justify-center items-center gap-5 bg-gradient-to-r from-[rgba(187,52,245,1)] to-[rgba(252,219,255,1)] rounded-lg text-white p-4 h-auto'>
                            <p className='text-3xl'><FaWallet /></p>
                            <div>
                                <p className='font-bold text-xl'>{stats?.revenue?.toFixed(2)}</p>
                                <p className='text-base'>Revenue</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='w-full flex justify-center items-center gap-5 bg-gradient-to-r from-[rgba(211,162,86,1)] to-[rgba(253,232,192,1)] rounded-lg text-white p-4 h-auto'>
                            <p className='text-3xl'><FaUsers /></p>
                            <div>
                                <p className='font-bold text-xl'>{stats?.users}</p>
                                <p className='text-base'>Customers</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='w-full flex justify-center items-center gap-5 bg-gradient-to-r from-[rgba(254,72,128,1)] to-[rgba(254,205,233,1)] rounded-lg text-white p-4 h-auto'>
                            <p className='text-3xl'><GiCook /></p>
                            <div>
                                <p className='font-bold text-xl'>{stats?.products}</p>
                                <p className='text-base'>Products</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='w-full flex justify-center items-center gap-5 bg-gradient-to-r from-[rgba(106,174,255,1)] to-[rgba(182,247,255,1)] rounded-lg text-white p-4 h-auto'>
                            <p className='text-3xl'><FaTruck /></p>
                            <div>
                                <p className='font-bold text-xl'>{stats?.orders}</p>
                                <p className='text-base'>Orders</p>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
            {/* Desktop design with flex */}
            <div className='hidden md:flex gap-5 mb-8'>
                <div className='w-1/4 h-[125px] flex justify-center items-center gap-5 bg-gradient-to-r from-[rgba(187,52,245,1)] to-[rgba(252,219,255,1)] rounded-lg text-white'>
                    <p className='text-2xl lg:text-4xl'><FaWallet /></p>
                    <div>
                        <p className='font-bold text-2xl lg:text-3xl'>${stats?.revenue.toFixed(2)}</p>
                        <p className='text-lg lg:text-xl'>Revenue</p>
                    </div>
                </div>
                <div className='w-1/4 h-[125px] flex justify-center items-center gap-5 bg-gradient-to-r from-[rgba(211,162,86,1)] to-[rgba(253,232,192,1)] rounded-lg text-white'>
                    <p className='text-2xl lg:text-4xl'><FaUsers /></p>
                    <div>
                        <p className='font-bold text-2xl lg:text-3xl'>{stats?.users}</p>
                        <p className='text-lg lg:text-xl'>Customers</p>
                    </div>
                </div>
                <div className='w-1/4 h-[125px] flex justify-center items-center gap-5 bg-gradient-to-r from-[rgba(254,72,128,1)] to-[rgba(254,205,233,1)] rounded-lg text-white'>
                    <p className='text-2xl lg:text-4xl'><GiCook /></p>
                    <div>
                        <p className='font-bold text-2xl lg:text-3xl'>{stats?.products}</p>
                        <p className='text-lg lg:text-xl'>Products</p>
                    </div>
                </div>
                <div className='w-1/4 h-[125px] flex justify-center items-center gap-5 bg-gradient-to-r from-[rgba(106,174,255,1)] to-[rgba(182,247,255,1)] rounded-lg text-white'>
                    <p className='text-2xl lg:text-4xl'><FaTruck /></p>
                    <div>
                        <p className='font-bold text-2xl lg:text-3xl'>{stats?.orders}</p>
                        <p className='text-lg lg:text-xl'>Orders</p>
                    </div>
                </div>
            </div>

            {/* --- Charts Section --- */}
            <div className="flex flex-col lg:flex-row items-center justify-center">
                <div className="w-full md:w-3/4 lg:w-1/2 h-56 md:h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={sortedChartData}
                        margin={{
                            // Set a small, balanced margin for mobile
                            top: 5,
                            right: 5,
                            left: -10, // A negative left margin can help center the axis
                            bottom: 5,
                        }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis
                                dataKey="_id"
                                // --- SOLUTION: Rotate the labels to prevent overlap ---
                                angle={0}
                                textAnchor="middle"
                                interval={0}
                                height={60}
                                style={{ fontSize: '12px' }}
                            />
                            <YAxis />
                            <Bar dataKey="quantity" fill="#8884d8" shape={<TriangleBar />} label={{ position: 'top' }}>
                                {sortedChartData?.map((entry, index) => (
                                    <Cell key={`cell-${entry._id}`} fill={colors[index % 6]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="w-full lg:w-1/2">
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Legend></Legend>
                            <Pie
                                data={sortedPieChartData}
                                cx="50%"
                                cy="50%"
                                labelLine={true}
                                label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {sortedPieChartData?.map((entry, index) => (
                                    <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default AdminHome;