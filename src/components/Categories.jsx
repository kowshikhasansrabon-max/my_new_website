import React from 'react';
import { FaBolt } from 'react-icons/fa';
import Product from './Product';

const Categories = () => {
    return (
        <div className='bg-[#F2F4F7] '>
            <div className='flex justify-center pt-20'>
                <div className='flex items-center bg-white border rounded-4xl px-3 py-1 w-50 
                            text-center border-gray-200 gap-4'>
                    <FaBolt className="text-[#00C2C5] border border-gray-200 p-1 rounded-full text-2xl" />
                    <p className='font-'>Top Class Courses</p>
                </div>
            </div>
            <h1 className='text-4xl font-bold text-[#162726] text-center pt-7'>
                Explore Featured Courses
            </h1>
            <Product></Product>
        </div>
    );
};

export default Categories;