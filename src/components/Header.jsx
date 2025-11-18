"use client";

import Link from 'next/link';
import React from 'react';
import { BiSolidCategory } from "react-icons/bi";

const Header = () => {
    return (
        <div className='border-t bg-white text-black py-3 border-b b border-gray-200'>
            <div className='container mx-auto px-8 flex flex-col md:flex-row items-center gap-10 '>

                {/* Categories */}
                <div className='flex items-center gap-2'>
                    <BiSolidCategory className='text-green-600 text-2xl'/>
                    <h3 className='uppercase font-semibold'>Categories</h3>
                </div>

                {/* Navigation */}
                <nav className='flex items-center gap-6 border-l border-gray-200 pl-8 font-semibold '>
                    <Link href="/home">HOME</Link>
                    <Link href="/about">ABOUT</Link>
                    <Link href="/shop">SHOP</Link>
                    <Link href="/blog">BLOG</Link>
                    <Link href="/contact">CONTACT</Link>
                </nav>

            </div>
        </div>
    );
};

export default Header;
