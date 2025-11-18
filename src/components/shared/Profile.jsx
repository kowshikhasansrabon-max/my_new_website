import React from 'react';
import { FaBolt } from 'react-icons/fa';

const Profile = () => {
    return (
        <div className='bg-white pt-20 pb-20'>
            <div className='container flex justify-between  mx-auto px-16'>
                <div>
                    <img className='rounded-3xl' src="https://html.rrdevs.net/edcare/assets/img/images/faq-img.png" alt="" />
                    <div className='border border-gray-200 py-6 w-60 bg-white  absolute -translate-y-64 -translate-x-24 rounded-2xl'>
                        <h1 className='text-2xl text-center font-semibold text-[#162726]'>Total Student</h1>
                        <div className='flex items-center pl-25 mt-2 justify-center'>
                            <img src="https://html.rrdevs.net/edcare/assets/img/images/faq-thumb-1.png" alt="" />
                            <img className='-translate-x-6' src="https://html.rrdevs.net/edcare/assets/img/images/faq-thumb-2.png" alt="" />
                            <img className='-translate-x-12' src="https://html.rrdevs.net/edcare/assets/img/images/faq-thumb-3.png" alt="" />
                            <img className='-translate-x-18' src="https://html.rrdevs.net/edcare/assets/img/images/faq-thumb-4.png" alt="" />
                            <div className='border -translate-x-24 p-2 border-gray-200 w-13 h-13 justify-center rounded-full bg-[#51A799]'>
                                <p className='font-bold text-2xl text-center text-white'>25+</p>
                            </div>

                        </div>
                    </div>
                </div>
                <div className=' pl-8 flex flex-col justify-center'>
                    <div className='flex items-center bg-white border rounded-4xl px-3 py-1 w-55 
                                    text-center border-gray-200 gap-4'>
                        <FaBolt className="text-[#00C2C5] border border-gray-200 p-1 rounded-full text-2xl" />
                        <p className=''>Most Asked Queston</p>
                    </div>
                    <h1 className='text-5xl py-6 text-[#162726] font-semibold'>Powerful Dashboard And High <br /> Performance Framework</h1>
                    <h2 className='text-xl font-semibold text-[#162726] pt-4'><span className='text-gray-500'>01.</span> What courses do you offer?</h2>
                    <h2 className='text-xl font-semibold text-[#162726] pt-4'><span className='text-gray-500'>02.</span> How Can Teachers Effectively Manage a Diverse Classroom?</h2>
                    <h2 className='text-xl font-semibold text-[#162726] pt-4'><span className='text-gray-500'>03.</span> How Is Special Education Delivered in Inclusive Classrooms?</h2>
                </div>
            </div>
        </div>
    );
};

export default Profile;