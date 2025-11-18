import React from "react";
import { FaBolt, FaBrain, FaCamera, FaChartLine, FaCode, FaUserTie, FaPalette, FaHeartbeat, FaSchool, FaCubes, FaUserTimes } from "react-icons/fa";

const categories = [
  // Row 1 (4 items)
  { icon: <FaUserTimes size={22} />, label: "Business Management" },
  { icon: <FaPalette size={22} />, label: "Arts & Design" },
  { icon: <FaBrain size={22} />, label: "Personal Development" },
  { icon: <FaHeartbeat size={22} />, label: "Health & Fitness" },

  // Row 2 (5 items)
  { icon: <FaChartLine size={22} />, label: "Marketing" },
  { icon: <FaUserTie size={22} />, label: "Business & Finance" },
  { icon: <FaCode size={22} />, label: "Computer Science" },
  { icon: <FaCamera size={22} />, label: "Video & Photography" },
  { icon: <FaBrain size={22} />, label: "Data Science" },

  // Row 3 (4 items)
  { icon: <FaSchool size={22} />, label: "IT Startup Agency" },
  { icon: <FaCode size={22} />, label: "Software Company" },
  { icon: <FaCubes size={22} />, label: "High-Tech Company" },
  { icon: <FaCubes size={22} />, label: "3D Gaming Studio" },
];

export default function HomeCategories() {
  return (
    <section className="py-20 bg-[#F3F7FA] w-full">
      <div className="container mx-auto text-center px-8">

        {/* Top Badge */}
        <div className="inline-flex gap-2 items-center bg-white shadow-sm px-4 py-2 rounded-full mb-6 border border-gray-200">
          <FaBolt className="text-[#00C2C5]" />
          <span className="text-sm font-medium">Our Course Categories</span>
        </div>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#093637] mb-12">
          Select The Industry Where You Want To Learn
        </h2>

        {/* Category Items - Custom layout */}
        <div className="flex flex-col items-center gap-8">

          {/* Row 1 → 4 items */}
          <div className="flex flex-wrap justify-center gap-6">
            {categories.slice(0, 4).map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-white bg-white px-6 py-4 hover:bg-[#64B8AD] rounded-full shadow-sm border border-gray-200 hover:shadow-md transition cursor-pointer"
              >
                <span className="text-[#00C2C5] border rounded-full p-1 bg-white">{item.icon}</span>
                <span className="font-medium text-gray-800 whitespace-nowrap">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Row 2 → 5 items */}
          <div className="flex flex-wrap justify-center gap-6">
            {categories.slice(4, 9).map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-white bg-white px-6 py-4 hover:bg-[#64B8AD] rounded-full shadow-sm border border-gray-200 hover:shadow-md transition cursor-pointer"
              >
                <span className="text-[#00C2C5] border rounded-full p-1 bg-white">{item.icon}</span>
                <span className="font-medium text-gray-800 whitespace-nowrap">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Row 3 → 4 items */}
          <div className="flex flex-wrap justify-center gap-6">
            {categories.slice(9, 13).map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-white bg-white px-6 py-4 hover:bg-[#64B8AD] rounded-full shadow-sm border border-gray-200 hover:shadow-md transition cursor-pointer"
              >
                <span className="text-[#00C2C5] border rounded-full p-1 bg-white">{item.icon}</span>
                <span className="font-medium text-gray-800 whitespace-nowrap">{item.label}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}