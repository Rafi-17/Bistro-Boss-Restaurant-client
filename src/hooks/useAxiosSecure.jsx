import axios from 'axios';
import React from 'react';
import useAuth from './useAuth';
import { useNavigate } from 'react-router-dom';

const axiosSecure = axios.create({
    baseURL: 'http://localhost:5000'
})
const useAxiosSecure = () => {
    const {logoutUser} = useAuth();
    const navigate = useNavigate();
    axiosSecure.interceptors.request.use((config)=>{
        const token = localStorage.getItem('access-token');
        config.headers.authorization = `Bearer ${token}`;
        // console.log('stopped',config.headers.authorization);
        return config;
    },(error)=>{
        return Promise.reject(error)
    })
    axiosSecure.interceptors.response.use((respone)=>{
        return respone;
    },async (err)=>{
        const status = err.response.status;
        // console.log(err.response.status);
        if(status =='401' || status =='403'){
            await logoutUser()
            navigate('/login')
        }
        return Promise.reject(err)
    })
    return axiosSecure;
};

export default useAxiosSecure;