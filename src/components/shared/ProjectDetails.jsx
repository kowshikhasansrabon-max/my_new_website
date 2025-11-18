import React from 'react';
import { FaAward, FaBolt } from 'react-icons/fa';
import { HiOutlineLightBulb } from "react-icons/hi";

const ProjectDetails = () => {
    return (
        <div className='bg-white h-screen  mb-30 pt-20'>
            <div className='flex container mx-auto px-8 items-center'>
                <div className='flex items-center gap-8'>
                    <div className=' rounded-tl-4xl w-95 h-140 border-[#00C2C5] border-2'>
                        <img className='rounded-tl-4xl -translate-x-20 translate-y-10' src="https://html.rrdevs.net/edcare/assets/img/images/content-img-1.png" alt="" />
                    </div>
                    <div className='-translate-x-40'>
                        <img className='rounded-tr-4xl rounded-bl-4xl' src="https://html.rrdevs.net/edcare/assets/img/images/content-img-2.png" alt="" />
                        <img className='pt-4 rounded-tl-4xl rounded-br-4xl' src="https://html.rrdevs.net/edcare/assets/img/images/content-img-3.png" alt="" />
                    </div>
                </div>
                <div className=''>
                    <div className='flex items-center bg-white border rounded-4xl px-3 py-2 w-70 
                                                        text-center border-gray-200 gap-4'>
                        <FaBolt className="text-[#00C2C5] border bg-[#F2FDFF] border-gray-200 p-1 rounded-full text-2xl" />
                        <p className='text-xl'>How We Start Journey</p>
                    </div>

                    <h1 className='text-4xl font-semibold pt-6 pb-4'>We Care About Your Life For <br />
                        Better Future</h1>
                    <p className='w-110 text-justify text-gray-500 pb-4'>This includes offering personalized feedback, fostering a sense of community  through discussion forums and group projects, and providing continuous support to address challenges and improve.</p>
                    <div className='flex flex-col gap-8'>
                        <div className='border w-130 border-gray-200 hover:scale-105 duration-700 h-40 rounded-md flex items-center gap-4 px-3 '>
                            <FaAward className='text-7xl hover:text-white bg-[#F0FCFF] duration-500 border-white hover:bg-[#00C2C5] rounded-full p-3 border w-20 h-20' />
                            <div>
                                <h2 className='text-3xl font-semibold pb-2'>Master Certified Trainer</h2>
                                <p className='text-gray-500'>This includes offering personalized feedback, fostering a <br /> sense of community through discussion.</p>
                            </div>
                        </div>
                        <div className='border w-130 border-gray-200 hover:scale-105 duration-700 h-40 rounded-md flex items-center gap-4 px-3 '>
                            <HiOutlineLightBulb className='text-7xl hover:text-white bg-[#F0FCFF] duration-500 border-white hover:bg-[#00C2C5] rounded-full p-3 border w-20 h-20' />
                            <div>
                                <h2 className='text-3xl font-semibold pb-2'>Coach Certification Program</h2>
                                <p className='text-gray-500'>This includes offering personalized feedback, fostering a <br /> sense of community through discussion.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetails;