import { IoCallOutline, IoLocationOutline, IoLogoLinkedin } from "react-icons/io5";
import { FaFacebook, FaInstagram, FaRegUser } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const TopHeader = () => {
    return (
        <div className="bg-[#1F2C30] text-white text-xs">
            <div className="container mx-auto px-4 md:px-8 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">

                {/* LEFT SIDE */}
                <div className="flex flex-col sm:flex-row sm:justify-center md:justify-start items-center gap-2 md:gap-8 w-full">

                    {/* Phone */}
                    <div className="flex items-center gap-2 transition cursor-pointer">
                        <IoCallOutline className="hover:text-green-600" />
                        <p className="hover:text-green-600">+8801328604178</p>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2  transition cursor-pointer">
                        <IoLocationOutline  className="hover:text-green-600"/>
                        <p className="hover:text-green-600">Mohakhali, Dhaka-1206</p>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="flex flex-col sm:flex-row sm:justify-center md:justify-end items-center gap-2 md:gap-6 w-full">

                    {/* Login/Register */}
                    <div className="flex items-center gap-2  transition">
                        <FaRegUser className="hover:text-green-600"/>
                        <div className="flex items-center gap-3">
                            <button className="hover:text-green-600">Login</button>
                            <p>/</p>
                            <button className="hover:text-green-600">Register</button>
                        </div>
                    </div>

                    {/* Social Icons */}
                    <div className="flex items-center gap-3 sm:gap-4">
                        <p className="hover:text-green-600 transition">Follow Us:</p>

                        <div className="flex items-center gap-3 sm:gap-4">
                            <a href="https://www.facebook.com/koushik720" target="blank" className="hover:text-green-600 transition">
                                <FaFacebook />
                            </a>
                            <a href="https://x.com/KSrabon62975" target="blank" className="hover:text-green-600 transition">
                                <FaXTwitter />
                            </a>
                            <a href="https://www.instagram.com/kou.shik720/?hl=en" target="blank" className="hover:text-green-600 transition">
                                <FaInstagram />
                            </a>
                            <a href="https://www.linkedin.com/in/md-koushik-mia-1a5a0324b/" target="blank" className="hover:text-green-600 transition">
                                <IoLogoLinkedin />
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default TopHeader;
