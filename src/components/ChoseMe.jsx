import React from 'react';
import { FaBolt } from 'react-icons/fa';

const ChoseMe = () => {
    return (
        <div className='bg-[#1B292C] pb-20'>
            
            {/* Top Badge */}
            <div className='flex justify-center pt-15'>
                <div className='flex items-center bg-white border rounded-4xl px-3 py-1 w-45 
                text-center border-gray-200 gap-4'>
                    <FaBolt className="text-[#00C2C5] border border-gray-200 p-1 rounded-full text-2xl" />
                    <p className=''>Why Chose Us</p>
                </div>
            </div>

            {/* Title */}
            <h1 className='text-4xl font-bold text-white text-center pt-7'>
                Explore Yourself All Over The World
            </h1>

            {/* 3 Items Center */}
            <div className='container mx-auto px-8 flex justify-center items-center gap-16 pt-16'>
                
                {/* Item 1 */}
                <div className='flex flex-col border-dotted border-r border-gray-200 pr-14 items-center text-center'>
                    <img 
                        className='border border-[#1A2427] border-4 w-20 h-20 rounded-full p-3 
                        bg-[#51A799] text-white translate-y-10 '
                        src="https://html.rrdevs.net/edcare/assets/img/icon/promo-4.png" 
                        alt="" 
                    />
                    <img src="https://html.rrdevs.net/edcare/assets/img/images/promo-img-1.png" alt="" />
                    
                    <div className='text-white pt-6'>
                        <h3 className='text-xl font-bold text-[#F9F9F9]'>Book Free Consultation</h3>
                        <p className='text-[#8F9395]'>
                            Standards in leadership skills synergize <br />
                            optimal expertise rather than innovative <br />
                            leadership skills.
                        </p>
                    </div>
                </div>

                {/* Item 2 */}
                <div className='flex border-dotted border-r pr-14 border-gray-200 flex-col items-center text-center'>
                    <img 
                        className='border border-[#1A2427] border-4 w-20 h-20 rounded-full p-3 
                        bg-[#51A799] text-white translate-y-10'
                        src="https://html.rrdevs.net/edcare/assets/img/icon/promo-5.png" 
                        alt="" 
                    />
                    <img src="https://html.rrdevs.net/edcare/assets/img/images/promo-img-2.png" alt="" />
                    
                    <div className='text-white pt-6'>
                        <h3 className='text-xl font-bold text-[#F9F9F9]'>Book Free Consultation</h3>
                        <p className='text-[#8F9395]'>
                            Standards in leadership skills synergize <br />
                            optimal expertise rather than innovative <br />
                            leadership skills.
                        </p>
                    </div>
                </div>

                {/* Item 3 */}
                <div className='flex flex-col items-center text-center'>
                    <img 
                        className='border border-[#1A2427] border-4 w-20 h-20 rounded-full p-3 
                        bg-[#51A799] text-white translate-y-10'
                        src="https://html.rrdevs.net/edcare/assets/img/icon/promo-6.png" 
                        alt="" 
                    />
                    <img src="https://html.rrdevs.net/edcare/assets/img/images/promo-img-3.png" alt="" />
                    
                    <div className='text-white pt-6'>
                        <h3 className='text-xl font-bold text-[#F9F9F9]'>Book Free Consultation</h3>
                        <p className='text-[#8F9395]'>
                            Standards in leadership skills synergize <br />
                            optimal expertise rather than innovative <br />
                            leadership skills.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ChoseMe;
 