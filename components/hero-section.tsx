import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative min-h-[728px] flex items-center justify-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/hero-img.webp')`,
        }}
      >
        <div className="absolute inset-0 "></div>
      </div>
      {/* Content */}
      <div className="relative z-10 text-white container px-6 flex items-center pt-30">
        <div className="">
          <div className="inline-flex items-center bg-[#FFFFFF1A] h-[33px] px-3.5 rounded-full text-sm font-medium mb-4">
            <span>Your Personal Therapist</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-6 leading-12">
            Helping You Find
            <br />
            the{" "}
            <span className="font-allison font-normal text-8xl text-[#83cc61] ml-2">
              Answer
            </span>
          </h1>
          <p className="text-white/90 text-base leading-relaxed max-w-[607px] mb-5">
            Lorem ipsum consequat ut mollit consequat ad reprehenderit sint in
            consequat ex mollit ex adipisicing nulla in incididunt officia sit
            nostrud culpa eu culpa commodo velit in ad cupidatat laboris in ut
            sit.
          </p>
          <button className="px-4 py-2 bg-[#5a9e7c]  text-white  rounded-full transition-all duration-300 font-medium hover:shadow-[2px_2px_20px_0px_rgba(29,29,31,0.5)]">
            Our Services
          </button>
        </div>
        <div>
          <Image
            alt="logo"
            src="/girl.webp"
            width={576}
            height={648}
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
