import React from "react";
import { FaBolt, FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const teachers = [
    {
        img: "https://html.rrdevs.net/edcare/assets/img/team/team-1.png",
        name: "Zaramane Mass Likan",
        role: "Online Teachers",
    },
    {
        img: "https://html.rrdevs.net/edcare/assets/img/team/team-2.png",
        name: "Amelia Grace Lily",
        role: "Online Teachers",
    },
    {
        img: "https://html.rrdevs.net/edcare/assets/img/team/team-3.png",
        name: "Mason Logan Dee",
        role: "Online Teachers",
    },
    {
        img: "https://html.rrdevs.net/edcare/assets/img/team/team-4.png",
        name: "Isabella Charlotte",
        role: "Online Teachers",
    },
];

const SocialContact = () => {
    return (
        <div className="pb-20">
            {/* Top badge */}
            <div className="flex justify-center pt-15">
                <div className="flex items-center bg-white border rounded-4xl px-3 py-1 w-45 text-center border-gray-200 gap-4">
                    <FaBolt className="text-[#00C2C5] border border-gray-200 p-1 rounded-full text-2xl" />
                    <p>Our Instructors</p>
                </div>
            </div>

            {/* Title */}
            <h1 className="text-4xl font-bold text-[#162726] text-center py-8">
                Explore Our Worlds Best Courses
            </h1>

            {/* Cards */}
            <div className="flex container mx-auto px-8 justify-between gap-6">
                {teachers.map((t, index) => (
                    <div
                        key={index}
                        className="border rounded-2xl bg-white border-[#EDFAFF] overflow-hidden relative group"
                    >
                        {/* Image wrapper */}
                        <div className="relative">
                            <img
                                className="rounded-tl-2xl h-70 w-80 object-cover rounded-tr-2xl"
                                src={t.img}
                                alt=""
                            />

                            {/* Overlay Icons */}
                            <div
                                className="
                                    absolute inset-0 bg-black/50 flex items-center justify-center 
                                    opacity-0 group-hover:opacity-100 
                                    transition-all duration-500 ease-in-out
                                "
                            >
                                <div className="flex gap-4">
                                    {/* FACEBOOK */}
                                    <a href="https://www.facebook.com/koushik720" target="blank">
                                        <div
                                            className="
                                            bg-white p-3 rounded-full shadow 
                                            transition-all duration-300
                                            hover:bg-[#00C2C5] hover:text-white">
                                            <FaFacebookF className="text-[#00C2C5] text-xl hover:text-white transition-all duration-300" />
                                        </div>

                                    </a>
                                    {/* INSTAGRAM */}
                                    <a href="https://www.instagram.com/kou.shik720/" target="blank">
                                        <div
                                            className="
                                            bg-white p-3 rounded-full shadow 
                                            transition-all duration-300
                                            hover:bg-[#00C2C5] hover:text-white">
                                            <FaInstagram className="text-[#00C2C5] text-xl hover:text-white transition-all duration-300" />
                                        </div>
                                    </a>

                                    {/* LINKEDIN */}
                                    <a href="https://www.linkedin.com/in/md-koushik-mia-1a5a0324b/ " target="blank">
                                        <div
                                            className="
                                            bg-white p-3 rounded-full shadow 
                                            transition-all duration-300
                                            hover:bg-[#00C2C5] hover:text-white">
                                            <FaLinkedinIn className="text-[#00C2C5] text-xl hover:text-white transition-all duration-300" />
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="pl-6 pb-4">
                            <h2 className="text-2xl font-bold py-3">{t.name}</h2>
                            <p className="text-xl text-[#00C2C5]">{t.role}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SocialContact;
