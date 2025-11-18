import React, { useEffect, useState } from 'react';
import { CgShapeZigzag } from 'react-icons/cg';
import { FaPlay } from 'react-icons/fa';
import { SlEnergy } from 'react-icons/sl';

const HomeHero = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;
        const end = 256;
        const duration = 2000;
        const incrementTime = Math.floor(duration / end);

        const counter = setInterval(() => {
            start++;
            setCount(start);
            if (start === end) clearInterval(counter);
        }, incrementTime);

        return () => clearInterval(counter);
    }, []);

    return (
        <div>
            <div>
                <div className='container flex justify-between mx-auto px-8 pt-10'>

                    {/* LEFT TEXT AREA */}
                    <div className='pt-14'>
                        {/* Top Badge */}
                        <div className='flex items-center w-fit px-4 py-2 gap-4 bg-white border border-[#E3EDF4] rounded-3xl'>
                            <SlEnergy className='text-green-600 bg-[#DFF1EF] rounded-full p-1 text-xl' />
                            <p>Welcome to Online Education</p>
                        </div>

                        {/* Heading */}
                        <div className='pt-5'>
                            <h1 className='text-5xl font-semibold leading-tight'>
                                Start learning from <br />
                                the world’s <span className='text-[#64B8AD]'>best institutions</span>
                            </h1>

                            {/* Buttons */}
                            <div className='flex items-center gap-4 py-6'>
                                <button className='bg-[#51A799] text-white px-9 py-3 text-sm rounded-3xl font-semibold'>
                                    Get Started
                                </button>

                                <button className="flex items-center gap-3 bg-white shadow-sm px-4 py-2 rounded-full hover:bg-gray-100 transition cursor-pointer">
                                    <div className="w-6 h-6 bg-[#1ec7a6] flex items-center justify-center rounded-full">
                                        <FaPlay size={10} className="text-white ml-0.5" />
                                    </div>
                                    <span className="text-gray-700 font-medium">Watch the video</span>
                                </button>
                            </div>

                            {/* Hero Users */}
                            <div className='flex items-center pt-3'>
                                <img src="https://wp.rrdevs.net/edcare/wp-content/uploads/2024/12/hero-author-1.png" />
                                <img className='-translate-x-4' src="https://wp.rrdevs.net/edcare/wp-content/uploads/2024/12/hero-author-2.png" />
                                <img className='-translate-x-8' src="https://wp.rrdevs.net/edcare/wp-content/uploads/2024/12/hero-author-3.png" />
                                <img className='-translate-x-12' src="https://wp.rrdevs.net/edcare/wp-content/uploads/2024/12/hero-author-4.png" />
                                <p className='text-xs -translate-x-8'>
                                    <span className='text-green-500'>10k</span> Enrolment
                                </p>
                            </div>

                            <h2 className='text-2xl pt-6 font-semibold'>
                                Explore <span className='text-[#1ec7a6]'>1350+ </span>Courses within Subject
                            </h2>
                            <div className="flex flex-col text-7xl rotate-90 translate-y-60 -translate-x-70 animate-bounce duration-700 space-y-[5px]">
                                <CgShapeZigzag className="text-cyan-400" />
                                <CgShapeZigzag className="text-gray-800" />
                            </div>
                        </div>
                    </div>

                    {/* RIGHT IMAGE AREA */}
                    <div className='relative pt-7'>

                        {/* Main Hero Image */}
                        <img
                            className='rounded-4xl w-95'
                            src="https://wp.rrdevs.net/edcare/wp-content/uploads/2024/12/hero-img-1.png"
                        />

                        {/* CountUp Box (left-right bounce) */}
                        <div className='border rounded-2xl px-6 py-4 w-40 bg-white 
                        border-white absolute top-55 animate-bounce -left-20 animate-left-right'>
                            <p className='text-3xl font-bold text-[#51A799] pb-1'>{count}+</p>
                            <p className='uppercase font-semibold text-xs pb-1'>Crashed Courses</p>
                        </div>

                        {/* Dot Shape (slow bounce) */}
                        <img
                            className='w-40 absolute bottom-55 left-70 animate-bounce duration-1000 animate-smooth-bounce'
                            src="https://wp.rrdevs.net/edcare/wp-content/themes/edcare/assets/img/shapes/hero-shape-1.png"
                        />
                    </div>

                </div>
            </div>
        </div>
    );
};

export default HomeHero;