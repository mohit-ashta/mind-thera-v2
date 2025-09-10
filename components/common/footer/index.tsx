"use client";

import { footerData } from "@/lib/json";
import Image from "next/image";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="bg-[#f7f8fa]">
      <div className="flex justify-end">
        <Image
          alt="logo"
          src="/flowers-crop-3.webp"
          width={354}
          height={638}
          className="object-cover"
        />
      </div>
      <div className="container mx-auto sm:px-4 lg:px-0 pt-10 -mt-65">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <Image
              alt="logo"
              src={footerData.about.logo}
              width={254}
              height={52}
            />
            <p className="text-base font-normal text-[#7b8893] mt-5 max-w-[361px] leading-7 helvetica">
              {footerData.about.description}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {footerData.columns.map((col, i) => (
              <div key={i}>
                <h3 className="text-lg font-medium text-[#202020] mb-5">
                  {col.title}
                </h3>
                <ul className="space-y-3">
                  {col.links.map((link, idx) => (
                    <li key={idx}>
                      <Link
                        href={link.href}
                        className="text-base font-normal text-[#5d6371] hover:text-[#83CC61]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div>
            <div className="text-base font-bold text-[#212529] flex gap-2 items-center">
              <footerData.contact.location.icon
                size={15}
                className="text-[#5a9e7d]"
              />
              <span>{footerData.contact.location.title}</span>
            </div>
            <p className="text-[#7b8893] hover:text-[#83CC61] mb-5 text-base font-normal mt-2">
              {footerData.contact.location.address}
            </p>
            <div className="text-base font-bold text-[#212529] flex gap-2 items-center">
              <footerData.contact.email.icon
                size={15}
                className="text-[#5a9e7d]"
              />
              <span>{footerData.contact.email.title}</span>
            </div>
            <p className="text-[#7b8893] hover:text-[#83CC61] text-base font-normal mt-2">
              {footerData.contact.email.address}
            </p>
            <div className="flex items-center gap-4 mt-5 text-[#585f6a]">
              {footerData.social.map((s, i) => {
                const Icon = s.icon;
                return (
                  <Link
                    key={i}
                    href={s.href}
                    className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white transition cursor-pointer"
                  >
                    <Icon />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-5 mt-16">
        <div className="container flex items-center justify-between mx-auto">
          <p className="text-[#7b8893]">{footerData.bottom.copyright}</p>
          <div className="flex gap-3 items-center">
            {footerData.bottom.links.map((l, i) => (
              <Link
                key={i}
                href={l.href}
                className="text-[#585f6a] text-base font-medium"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
