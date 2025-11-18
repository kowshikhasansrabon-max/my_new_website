import Link from 'next/link';
import React from 'react';
import { IoIosStar } from "react-icons/io";

const page = async ({ params }) => {
    const { shop_id } = await params


    const res = await fetch(`http://localhost:5000/products/${shop_id}`);
    const product = await res.json()

    return (
        <div className='flex justify-center container mx-auto px-8 h-screen items-center'>
            <div className='border rounded-2xl p-4 border-gray-200 w-100'>
                <div className='flex mx-auto justify-center'>
                    <img className='rounded-md' src={product.image} alt="" />
                </div>
                <div className='flex justify-between'>
                    <h1 className='text-3xl font-bold text pt-4 cursor-pointer hover:text-[#51A799] hover:underline'>{product.name}</h1>
                    <p className='pt-3 text-2xl font-semibold text-amber-600'>{product.category}</p>
                </div>

                <p className='w-90 text-justify text-gray-600 py-6'>{product.description}</p>

                <div className=' flex items-center justify-between pt-5'>
                    <div className='flex gap-8'>
                        <div className='flex items-center gap-1 text-2xl font-semibold text-amber-600'>
                            <IoIosStar />
                            <IoIosStar />
                            <IoIosStar />
                            <IoIosStar />
                            <IoIosStar />
                        </div>
                        <p>({product.rating})</p>
                    </div>
                    <div>
                        <p>Stock: {product.stock}</p>
                    </div>
                </div>
                <div className='flex justify-between items-center pt-3'>
                    <p className='text-xl text-gray-600 '>$ {product.price}</p>
                    <Link href={`/shop`}>
                        <button className='border border-gray-300 rounded-3xl text-2xl px-3 py-1 text-white  bg-[#51A799] text-center'>Buy Now</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default page;