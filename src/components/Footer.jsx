import React from "react";
import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { CgInstagram, CgTwitter, CgYoutube } from "react-icons/cg";

export default function Footer() {
  return (
    <footer className="bg-[#0D2B2A] text-white py-16 w-full">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 px-8">
        {/* GET IN TOUCH */}
        <div>
          <h2 className="font-bold text-lg mb-3">GET IN TOUCH!</h2>
          <div className="w-12 h-[2px] bg-white mb-4"></div>
          <p className="text-sm leading-relaxed mb-4">
            Fusce varius, dolor tempor interdum tristique bibendum.
          </p>
          <p className="font-semibold text-md mb-2 hover:text-[#64B8AD] duration-1000 cursor-pointer">📞 (+880) 1328604178</p>
          <p className="mb-4 hover:text-[#64B8AD] duration-1000 cursor-pointer">kowshikhasansrabon@gmail.com</p>

          {/* Social Icons */}
          <div className="flex gap-4 text-white">
            <a className="hover:text-[#64B8AD] duration-1000 cursor-pointer" href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook size={20} /></a>
            <a className="hover:text-[#64B8AD] duration-1000 cursor-pointer" href="https://instagram.com" target="_blank" rel="noopener noreferrer"><CgInstagram size={20} /></a>
            <a className="hover:text-[#64B8AD] duration-1000 cursor-pointer" href="https://twitter.com" target="_blank" rel="noopener noreferrer"><CgTwitter size={20} /></a>
            <a className="hover:text-[#64B8AD] duration-1000 cursor-pointer" href="https://behance.net" target="_blank" rel="noopener noreferrer"><FaLinkedin size={20} /></a>
            <a className="hover:text-[#64B8AD] duration-1000 cursor-pointer" href="https://youtube.com" target="_blank" rel="noopener noreferrer"><CgYoutube size={20} /></a>
          </div>
        </div>

        {/* COMPANY INFO */}
        <div>
          <h2 className="font-bold text-lg mb-3">COMPANY INFO</h2>
          <div className="w-12 h-[2px] bg-white mb-4"></div>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-[#64B8AD] duration-1000">➜ About Us</li>
            <li className="hover:text-[#64B8AD] duration-1000">➜ Resource Center</li>
            <li className="hover:text-[#64B8AD] duration-1000">➜ Careers</li>
            <li className="hover:text-[#64B8AD] duration-1000">➜ Instructor</li>
            <li className="hover:text-[#64B8AD] duration-1000">➜ Become A Teacher</li>
          </ul>
        </div>

        {/* USEFUL LINKS */}
        <div>
          <h2 className="font-bold text-lg mb-3">USEFUL LINKS</h2>
          <div className="w-12 h-[2px] bg-white mb-4"></div>
          <ul className="space-y-3 text-sm ">
            <li className="hover:text-[#64B8AD] duration-1000">➜ All Courses</li>
            <li className="hover:text-[#64B8AD] duration-1000">➜ Digital Marketing</li>
            <li className="hover:text-[#64B8AD] duration-1000">➜ Design & Branding</li>
            <li className="hover:text-[#64B8AD] duration-1000">➜ Storytelling & Voice Over</li>
            <li className="hover:text-[#64B8AD] duration-1000">➜ News & Blogs</li>
          </ul>
        </div>

        {/* RECENT POST */}
        <div>
          <h2 className="font-bold text-lg mb-3">RECENT POST</h2>
          <div className="w-12 h-[2px] bg-white mb-4"></div>
          <div className="space-y-6">
            {/* Post 1 */}
            <div className="flex gap-4 items-center">
              <img src="https://html.rrdevs.net/edcare/assets/img/images/footer-post-1.png" alt="Post" className="w-20 h-20 rounded-md object-cover" />
              <div>
                <p className="text-sm font-semibold hover:text-[#64B8AD] hover:underline">Where Dreams Find A Home</p>
                <p className="text-xs mt-1 hover:text-[#64B8AD]">📅 20 April, 2025</p>
              </div>
            </div>
            {/* Post 2 */}
            <div className="flex gap-4 items-center">
              <img src="https://html.rrdevs.net/edcare/assets/img/images/footer-post-2.png" alt="Post" className="w-20 h-20 rounded-md object-cover" />
              <div>
                <p className="text-sm font-semibold hover:text-[#64B8AD] hover:underline">Where Dreams Find A Home</p>
                <p className="text-xs mt-1 hover:text-[#64B8AD]">📅 20 April, 2025</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}