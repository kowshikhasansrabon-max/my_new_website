import React from 'react';
import { BiCategory } from "react-icons/bi";
import { CiHeart } from "react-icons/ci";
import { CiSearch } from "react-icons/ci";
import { AiOutlineShoppingCart } from "react-icons/ai";



const MidHeader = () => {
    return (
        <div className='bg-white text-black shadow-sm'>
            <div className='container mx-auto flex flex-col md:flex-row justify-between items-center py-3 px-4 md:px-8 gap-4'>

                {/* Logo */}
                <div className='flex items-center gap-2 cursor-pointer'>
                    <img
                        src="/Untitled_design__1_-removebg-preview.png"
                        alt="Logo"
                        width={100}
                        height={100}
                    />
                </div>

                {/* Category + Search */}
                <div className='border px-8 py-2 rounded-4xl bg-gray-200 border-gray-200'>
                    <div className='flex items-center gap-2    flex-1 max-w-lg'>
                        <BiCategory className='cursor-pointer'/>
                        <select className='flex bg-transparent outline-none cursor-pointer text-sm md:text-base'>
                            <option value="category">Category</option>
                            <option value="web-development">Web Development</option>
                            <option value="digital-marketing">Digital Marketing</option>
                            <option value="ui-ux">UI/UX Design</option>
                            <option value="graphics-design">Graphics Design</option>
                        </select>
                        <span className='hidden md:block text-gray-400'>|</span>
                        <input
                            type="search"
                            required
                            placeholder='Search Here'
                            className='flex-1 bg-transparent outline-none text-sm md:text-base' />

                        <button className='flex cursor-pointer items-center gap-2 border rounded-3xl border-gray-200 text-white px-2 py-1 bg-[#51A799]'><CiSearch className='text-2xl' /> Search</button>


                    </div>
                </div>
                <div>
                    <div className='flex items-center gap-4'>
                        <CiHeart className='text-4xl border cursor-pointer rounded-full p-2 border-gray-200 text-gray-500 w-12 h-12' />
                        <AiOutlineShoppingCart  className='text-4xl border cursor-pointer rounded-full p-2 border-gray-200 text-gray-500 w-12 h-12'/>
                        <button className='border bg-[#51A799] text-white px-6 rounded-3xl cursor-pointer py-3'>Start Free Trail</button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default MidHeader;
