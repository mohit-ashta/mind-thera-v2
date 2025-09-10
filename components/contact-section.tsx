"use client";

import { FaPlus } from "react-icons/fa";
import { IoCall, IoLocationSharp } from "react-icons/io5";
import { WiTime9 } from "react-icons/wi";
export default function ContactSection() {
  const images = [
    "/pic5.webp",
    "/about1.webp",
    "/pic6.webp",
    "/pic7.webp",
    "/pic8.webp",
    "/pic9.webp",
  ];

  return (
    <section>
      <div className="bg-[#5a9e7d] text-white py-10 px-6">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-start flex-col gap-3">
            <WiTime9 size={34} className="mt-1" />
            <div>
              <p>Mon - Sat: 8AM - 9PM</p>
              <p>Sunday: 10AM - 8PM</p>
            </div>
          </div>

          <div className="flex items-start flex-col gap-3">
            <IoLocationSharp size={34} className="mt-1" />
            <div>
              <p>789 Elm Avenue</p>
              <p>Brooklyn, NY 11201</p>
            </div>
          </div>

          <div className="flex items-start flex-col gap-3">
            <IoCall size={34} className="mt-1" />
            <div>
              <p>+929 333 9296</p>
              <p>contact@mindthera.com</p>
            </div>
          </div>

          <button className="px-4 py-2 bg-[#83cc62]  text-white  rounded-full transition-all duration-300 font-medium hover:shadow-[2px_2px_20px_0px_rgba(29,29,31,0.5)]">
            Make Appointment
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {images.map((src, idx) => (
          <div
            key={idx}
            className="overflow-hidden group relative flex justify-center items-center cursor-pointer transition-all duration-300"
          >
            <img
              src={src}
              alt={`Gallery ${idx}`}
              className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
            />

            <FaPlus
              className="
          absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          text-white opacity-0 
          group-hover:opacity-80
          transform scale-50
          transition-all duration-500 ease-out
          group-hover:scale-150
        "
              size={44}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
