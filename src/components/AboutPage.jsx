import React from 'react';
import { FaBolt } from 'react-icons/fa';
import { MdTouchApp } from "react-icons/md";


const AboutPage = () => {
    return (
        <div className='bg-[#F2F4F7] h-screen'>
            <div className='text-black container mx-auto px-8 pt-10'>
                <div className='justify-center items-center flex'>
                    <div className='flex items-center bg-white border rounded-4xl px-3 py-1 w-45 
                                text-center border-gray-200 gap-4'>
                        <FaBolt className="text-[#00C2C5] border border-gray-200 p-1 rounded-full text-2xl" />
                        <p className=''>Our Features</p>
                    </div>
                </div>
                <h1 className='flex justify-center pt-4 text-4xl font-bold'>Online Education That Improves You</h1>
                <div className='flex justify-between'>
                    <div className='pt-12 mx '>
                        <div className='mx-auto flex  '>
                           <MdTouchApp className='border rounded-full hover:bg-[#00C2C5] hover:text-white border-gray-200 bg-[#FFFFFF] p-6 translate-x-32 translate-y-10 w-30 h-30 duration-700 '/> 
                        </div>
                        <div className='border rounded-2xl py-18 w-90 border-gray-200 bg-[#FFFFFF] it justify-center text-center'>
                            <h2 className='font-bold text-[#162726] text-xl pt-3 '>Interactive Learning Tools</h2>
                            <p className='text-gray-400 pt-4'>Incorporating features like quizzes,<br />
                                simulations, and multimedia content that <br />
                                actively engage students.</p>
                        </div>
                    </div>
                    <div className='pt-12 mx '>
                        <div className='mx-auto flex  '>
                           <MdTouchApp className='border rounded-full duration-700  hover:bg-[#00C2C5] hover:text-white border-gray-200 bg-[#FFFFFF] p-6 translate-x-32 translate-y-10 w-30 h-30 '/> 
                        </div>
                        <div className='border rounded-2xl py-18 w-90 border-gray-200 bg-[#FFFFFF] it justify-center text-center'>
                            <h2 className='font-bold text-[#162726] text-xl pt-3 '>Interactive Learning Tools</h2>
                            <p className='text-gray-400 pt-4'>Incorporating features like quizzes,<br />
                                simulations, and multimedia content that <br />
                                actively engage students.</p>
                        </div>
                    </div>
                    <div className='pt-12 mx '>
                        <div className='mx-auto flex  '>
                            <MdTouchApp className='border rounded-full duration-700  hover:bg-[#00C2C5] hover:text-white border-gray-200 bg-[#FFFFFF] p-6 translate-x-32 translate-y-10 w-30 h-30 '/> 
                        </div>
                        <div className='border rounded-2xl py-18 w-90 border-gray-200 bg-[#FFFFFF] it justify-center text-center'>
                            <h2 className='font-bold text-[#162726] text-xl pt-3 '>Interactive Learning Tools</h2>
                            <p className='text-gray-400 pt-4'>Incorporating features like quizzes,<br />
                                simulations, and multimedia content that <br />
                                actively engage students.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;