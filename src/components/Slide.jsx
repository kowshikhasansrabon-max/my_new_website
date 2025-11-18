"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FaBolt } from "react-icons/fa";

// Sample Data
const testimonials = [
    {
        title: "Interactive Learning Experience",
        text: "I've been thoroughly impressed with how engaging and interactive the courses are on this platform...",
        name: "Markus Adina",
        role: "Writer",
        img: "https://html.rrdevs.net/edcare/assets/img/images/testi-author-3.png",
    },
    {
        title: "Amazing Support System",
        text: "The support team is always there to help. Quick response and great guidance!",
        name: "David Lee",
        role: "Developer",
        img: "https://html.rrdevs.net/edcare/assets/img/images/testi-author-3.png",
    },
    {
        title: "Very Helpful Courses",
        text: "The lessons are well-structured and incredibly easy to follow.",
        name: "Sarah Parker",
        role: "Designer",
        img: "https://html.rrdevs.net/edcare/assets/img/images/testi-author-3.png",
    },
];

export default function Slide() {
    const [index, setIndex] = useState(0);
    const [animate, setAnimate] = useState(false);

    const nextSlide = () => {
        setAnimate(true);
        setTimeout(() => {
            setIndex((prev) => (prev + 1) % testimonials.length);
            setAnimate(false);
        }, 300);
    };

    const prevSlide = () => {
        setAnimate(true);
        setTimeout(() => {
            setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
            setAnimate(false);
        }, 300);
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 4000);
        return () => clearInterval(timer);
    }, []);

    const current = testimonials[index];

    return (
        <div className="w-full bg-[#062927] border-b text-white py-30">
            <div className="container px-8 mx-auto grid md:grid-cols-2 gap-12 items-center">

                {/* LEFT */}
                <div>
                    <div className='flex items-center bg-white border rounded-4xl px-3 py-1 w-45 
                                   text-center border-gray-200 gap-4'>
                        <FaBolt className="text-[#00C2C5] border border-gray-200 p-1 rounded-full text-2xl" />
                        <p className='text-black'>Why Chose Us</p>
                    </div>

                    <h1 className="text-4xl font-bold leading-tight">
                        What Students Think and <br /> Say About EdCare
                    </h1>

                    <p className="text-white/70 mt-4 max-w-md">
                        Empowering students with engaging learning experiences.
                    </p>
                </div>

                {/* RIGHT */}
                <div className="relative flex justify-center">

                    <div
                        className={`bg-white text-black rounded-3xl shadow-xl px-14 py-10 max-w-2xl w-full 
                            transition-all duration-300 
                            ${animate ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"}`}
                    >

                        {/* Left Arrow */}
                        <button
                            onClick={prevSlide}
                            className="absolute left-[-60px] top-1/2 -translate-y-1/2 
                            bg-white w-14 h-14 flex items-center justify-center 
                            rounded-full shadow-lg"
                        >
                            <ChevronLeft size={26} />
                        </button>

                        {/* Right Arrow */}
                        <button
                            onClick={nextSlide}
                            className="absolute right-[-60px] top-1/2 -translate-y-1/2 
                            bg-white w-14 h-14 flex items-center justify-center 
                            rounded-full shadow-lg"
                        >
                            <ChevronRight size={26} />
                        </button>

                        {/* Content */}
                        <h2 className="text-2xl font-semibold mb-4">{current.title}</h2>

                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            {current.text}
                        </p>

                        <div className="flex items-center gap-4">
                            <img
                                src={current.img}
                                alt="User"
                                className="w-14 h-14 rounded-full object-cover"
                            />
                            <div>
                                <p className="font-semibold text-lg">{current.name}</p>
                                <p className="text-gray-500 text-sm">{current.role}</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
