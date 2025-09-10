"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, GraduationCap, Headset } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    { name: "Contact us", href: "/contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white shadow-lg" : "bg-transparent"
      )}
    >
      <div className="container mx-auto  sm:px-6 lg:px-0">
        <div className="flex justify-between items-center h-[79px]">
          <Link href="/" className="flex items-center space-x-3 group">
            {isScrolled ? (
              <Image
                alt="logo"
                src="/logo-black.webp"
                width={200}
                height={40}
              />
            ) : (
              <Image alt="logo" src="/logo.webp" width={200} height={40} />
            )}
          </Link>

          <div className="hidden md:flex items-center space-x-7">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "relative px-4 py-2 rounded-full text-[15px] font-semibold",
                  pathname === item.href
                    ? "text-[#83cc61]"
                    : isScrolled
                    ? "text-[#202020] hover:text-[#83cc61]"
                    : "text-white hover:text-[#83cc61]"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-5">
            <div
              className={`flex items-center gap-1 text-center font-semibold ${
                isScrolled ? "text-[#202020]" : "text-white"
              } `}
            >
              <Headset size={42} className="text-[#83cc61]" />
              <div>
                <span className="text-xs">Need Help?</span>
                <h2 className="text-base">+929 333 9296</h2>
              </div>
            </div>
            <button className="px-4 py-2 bg-[#5a9e7c]  text-white  rounded-full transition-all duration-300 font-medium hover:shadow-[2px_2px_20px_0px_rgba(29,29,31,0.5)]">
              Make Appointment
            </button>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg">
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "block px-4 py-3 rounded-lg text-base font-medium transition-colors duration-200",
                    pathname === item.href
                      ? "text-blue-600 bg-blue-50"
                      : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full font-medium">
                Get Started
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
