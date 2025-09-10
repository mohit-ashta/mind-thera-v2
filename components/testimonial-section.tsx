"use client";

import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import Image from "next/image";
import { team } from "@/lib/json";
import Link from "next/link";

export default function TeamSection() {
  return (
    <section className="relative pt-[220px] pb-[100px] mt-[122px]">
      <div className="container mx-auto sm:px-4 lg:px-0 -mt-60">
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center bg-[#e1ffd4] h-[33px] px-3.5 rounded-full text-sm font-bold mb-2"
            data-aos="fade-up"
          >
            <span>Behind the Scene</span>
          </div>
          <h2
            className="text-3xl md:text-[42px] font-medium text-foreground mb-5"
            data-aos="fade-up"
          >
            Our
            <span className="font-allison font-normal text-[#83cc61] mt-2 ms-2 text-[55px]">
              Team
            </span>
          </h2>
          <p className="text-[#7b8893] text-lg font-normal leading-8 max-w-[575px] mx-auto">
            Qui culpa qui consequat officia cillum quis irure aliquip ut dolore
            sit eu culpa ut irure nisi occaecat dolore adipisicing.
          </p>
        </div>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-4">
          {team.map((member) => (
            <div key={member.id} className="flex items-center relative">
              <Image
                height={288}
                width={288}
                src={member.image}
                alt={member.name}
                className="object-cover rounded-lg shadow-md"
              />
              <div className="bg-[#e1ffd4] p-6 rounded-lg shadow-sm w-[345px] py-12 absolute left-[40%] text-center">
                <h3 className="text-xl font-medium text-[#202020]">
                  {member.name}
                </h3>
                <p className="text-base font-normal mb-2 text-[#7B8893]">
                  {member.role}
                </p>
                <div className="flex items-center justify-center gap-4 mt-5 text-[#585f6a]">
                  <Link
                    href={"*"}
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-white  hover:bg-[#81ce60] text-[#81ce60] hover:text-white  transition duration-300 cursor-pointer"
                  >
                    <FaFacebookF />
                  </Link>
                  <Link
                    href={"*"}
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-white  hover:bg-[#81ce60] text-[#81ce60] hover:text-white  transition duration-300 cursor-pointer"
                  >
                    <FaXTwitter />
                  </Link>
                  <Link
                    href={"*"}
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-white  hover:bg-[#81ce60] text-[#81ce60] hover:text-white  transition duration-300 cursor-pointer"
                  >
                    <FaInstagram />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
