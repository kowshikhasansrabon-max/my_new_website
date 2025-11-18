"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { MdOutlinePlayLesson } from "react-icons/md";
import { FiUsers } from "react-icons/fi";
import { AiOutlineEye } from "react-icons/ai";
import { FaStar } from "react-icons/fa";

const Product = () => {
    const [products, setProducts] = useState([]);
    const [activeCategory, setActiveCategory] = useState("All");

    useEffect(() => {
        const load = async () => {
            const res = await fetch("http://localhost:5000/products");
            const data = await res.json();
            setProducts(data);
        };
        load();
    }, []);

    const categories = ["All", ...new Set(products.map((p) => p.category))];

    const filtered =
        activeCategory === "All"
            ? products
            : products.filter((p) => p.category === activeCategory);

    return (
        <div className="container mx-auto px-4 pb-16">

            <h1 className="text-center text-2xl font-extrabold my-4">
                Explore Featured Courses
            </h1>

            {/* CATEGORY BUTTONS */}
            <div className="flex justify-center  gap-3 flex-wrap mb-8">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-5 py-1.5 rounded-full cursor-pointer text-sm font-medium transition 
                            ${
                                activeCategory === cat
                                    ? "bg-green-500 text-white"
                                    : "bg-gray-100 text-black hover:bg-gray-200"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* PRODUCT GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2  translate-x-10 lg:grid-cols-3 gap-6">

                {filtered.slice(0, 3).map((product) => (
                    <div
                        key={product.id}
                        className="bg-white border hover:scale-105 duration-700 border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition p-3 w-80"
                    >
                        {/* IMAGE */}
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-44 cursor-pointer hover:scale-105 duration-700 object-cover rounded-xl"
                        />

                        {/* FREE TAG */}
                        <span className="inline-block mt-3 bg-green-100 text-green-600 px-3 py-0.5 rounded-full text-xs font-semibold">
                            Free
                        </span>

                        {/* TITLE */}
                        <h2 className="text-lg font-bold mt-2 leading-snug">
                            {product.name}
                        </h2>

                        {/* ICON ROW */}
                        <div className="flex items-center gap-3 text-gray-600 mt-3 text-xs">
                            <span className="flex items-center gap-1">
                                <MdOutlinePlayLesson size={14} /> Lesson 8
                            </span>
                            <span className="flex items-center gap-1">
                                <FiUsers size={14} /> 50
                            </span>
                            <span className="flex items-center gap-1">
                                <AiOutlineEye size={14} /> 12K
                            </span>
                        </div>

                        {/* INSTRUCTOR ROW */}
                        <div className="flex justify-between items-center mt-4">
                            <div className="flex items-center gap-2">
                                <img
                                    src="https://html.rrdevs.net/edcare/assets/img/images/course-author-1.png"
                                    className="w-8 h-8 rounded-full object-cover"
                                />
                                <div>
                                    <h4 className="text-xs font-semibold">
                                        {product.instructor}
                                    </h4>
                                    <p className="text-[10px] text-gray-500">
                                        Instructor
                                    </p>
                                </div>
                            </div>

                            {/* RATING */}
                            <div className="flex items-center gap-1 text-green-600">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} size={10} />
                                ))}
                                <span className="text-xs text-gray-600 ml-1">
                                    ({product.rating})
                                </span>
                            </div>
                        </div>

                        {/* PRICE + BUTTON */}
                        <div className="flex justify-between items-center mt-4">
                            <p className="text-base font-bold">${product.price}</p>

                            <Link href={`/shop/${product.id}`}>
                                <button className="px-4 py-1.5 border-gray-200 cursor-pointer rounded-full border text-xs font-medium hover:bg-gray-100 transition">
                                    View Details
                                </button>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Product;
