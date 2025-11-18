"use client";


import React from 'react';
import { MdWifiCalling3 } from 'react-icons/md';
import { SlEnergy } from 'react-icons/sl';
import CountUp from 'react-countup';

const AboutHero = () => {
    return (
        <div className='border-t pt-6 border-gray-400 pb-10'>
            <div className='flex justify-center pt-5 '>
                <h1 className="text-4xl font-bold text-[#51A799] uppercase underline">About Me</h1>
            </div>

            <div className="container mx-auto px-8 pb-10 flex justify-between pt-10">

                {/* ---------- Left Images ---------- */}
                <div className=' flex gap-4'>
                    <div>
                        <div className='border border-gray-200 p-1 mb-1 rounded-tr-4xl rounded-bl-4xl'>
                            <img className='rounded-bl-4xl h-80 rounded-tr-4xl' src="https://html.rrdevs.net/edcare/assets/img/images/about-img-1.jpg" alt="" />
                        </div>

                        <div className='flex items-center gap-2 border rounded-bl-4xl rounded-tr-4xl bg-[#51A799] text-white px-8 py-5 cursor-pointer'>
                            <MdWifiCalling3 className='text-5xl bg-white text-green-600 justify-center rounded-full p-2 border' />
                            <div>
                                <p className='text-xs font-semibold'>ONLINE SUPPORT</p>
                                <p className='font-bold'>+8801516552895</p>
                            </div>
                        </div>
                    </div>

                    <div className='pt-21'>
                        <img className='h-85 rounded-br-4xl rounded-tl-4xl' src="https://html.rrdevs.net/edcare/assets/img/images/about-img-2.jpg" alt="" />
                    </div>
                </div>

                {/* ---------- Right Content ---------- */}
                <div>
                    <div className='flex items-center w-47 gap-2 border border-gray-200 px-2 text-center py-1 justify-start rounded-3xl'>
                        <SlEnergy className='text-green-600 bg-[#DFF1EF] rounded-full p-1 text-xl' />
                        <p>Get More About Us</p>
                    </div>

                    <h1 className='text-4xl font-bold text-[#162726] pt-3'>
                        Over 10 Years in Distant learning <br /> for Skill Development
                    </h1>

                    <p className='w-150 text-justify pt-4 text-gray-500'>
                        Compellingly procrastinate equity invested markets with efficient process improvements. 
                        Actualize mission-critical partnerships with integrated portals. Authoritatively optimize 
                        low-risk high-yield metrics and plug-and-play potentialities.
                    </p>

                    {/* ---------- Stats Counter Section ---------- */}
                    <div className='flex items-center justify-between pt-8'>

                        {/* First Counter */}
                        <div className='flex items-center gap-5'>
                            <img className='border rounded-full w-20 h-20 p-3 border-gray-200 bg-white'
                                src="https://html.rrdevs.net/edcare/assets/img/icon/about-1.png" alt="" />

                            <div>
                                <p className='font-bold text-4xl text-[#51A799]'>
                                    <CountUp start={0} end={9.5} duration={2.5} decimals={1} />k+
                                </p>
                                <p className='text-gray-500 text-xs'>
                                    Total active students taking <br /> gifted courses
                                </p>
                            </div>
                        </div>

                        {/* Second Counter */}
                        <div className='flex items-center gap-5'>
                            <img className='border rounded-full w-20 h-20 p-3 border-gray-200 bg-white'
                                src="https://html.rrdevs.net/edcare/assets/img/icon/about-2.png" alt="" />

                            <div>
                                <p className='font-bold text-4xl text-[#51A799]'>
                                    <CountUp start={0} end={6.7} duration={2.5} decimals={1} />k+
                                </p>
                                <p className='text-gray-500 text-xs'>
                                    Total active students taking <br /> gifted courses
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className='pt-8'>
                        <button className='border bg-[#51A799] text-white px-6 rounded-3xl cursor-pointer py-3'>
                            Start Free Trail
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AboutHero;
