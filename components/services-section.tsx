import Image from "next/image";
import { IconCard } from "./common/icon-card";
import { services } from "@/lib/json";

export default function ServicesSection() {
  return (
    <section id="services" className="pb-24">
      <div data-aos="zoom-out">
        <Image
          alt="logo"
          src="/flowers-crop-2.webp"
          width={584}
          height={638}
          className="object-cover"
        />
      </div>
      <div className="container mx-auto sm:px-4 lg:px-0 -mt-60">
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center bg-[#e1ffd4] h-[33px] px-3.5 rounded-full text-sm font-bold mb-4"
            data-aos="fade-up"
          >
            <span>Our Services</span>
          </div>
          <div
            className="text-[42px] font-medium text-foreground"
            data-aos="fade-up"
          >
            Transform Your
            <br />
            <h2 className="font-allison font-normal text-[72px] -mt-8 text-[#83cc61]">
              Mental Health
            </h2>
          </div>
          <p className="text-[#7b8893] text-lg font-normal leading-8 max-w-[575px] mx-auto">
            Qui culpa qui consequat officia cillum quis irure aliquip ut dolore
            sit eu culpa ut irure nisi occaecat dolore adipisicing do pariatur.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14 px-6 max-w-7xl mx-auto">
          {services.map((service) => (
            <IconCard
              key={service.id}
              id={service.id}
              title={service.title}
              description={service.description}
              image={service.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
