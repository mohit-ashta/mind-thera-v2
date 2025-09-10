import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Image from "next/image";
import { pricingPlans } from "@/lib/json";

export default function PricingSection() {
  return (
    <section className="relative bg-[url('/banner2.webp')] bg-cover bg-center bg-no-repeat bg-fixed py-[100px] mb-[122px]">
      <div className=" container mx-auto px-4">
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center bg-[#FFFFFF1A] h-[33px] px-3.5 rounded-full text-sm font-bold mb-2 text-[#FFFFFF]"
            data-aos="fade-up"
          >
            <span>Our Package</span>
          </div>
          <h2
            className="text-[42px] font-medium text-white mb-2"
            data-aos="fade-up"
          >
            Pricing{" "}
            <span className="font-allison font-normal text-[#83cc61] ml-2 text-[53px]">
              Plans
            </span>
          </h2>
          <p className="text-[#F5F5F7] max-w-[576px] mx-auto leading-normal mb-5">
            Qui culpa qui consequat officia cillum quis irure aliquip ut dolore
            sit eu culpa ut irure nisi occaecat dolore adipisicing.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mx-auto">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              className="relative pt-0 border-0"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay={`${index * 500}`}
            >
              <CardHeader className="p-0">
                <h3
                  className={`text-xl font-medium text-[#F8F9FA] p-4 mb-2.5 rounded-t-lg
          ${plan.popular ? "bg-[#83CC61]" : "bg-[#5A9E7C]"}
        `}
                >
                  {plan.title}
                </h3>
                <div className="px-6 py-2 mb-5">
                  <div className="flex justify-between items-center mb-5">
                    <div>
                      <h3 className="text-sm font-medium text-[#212529]">
                        Start from
                      </h3>
                      <div>
                        <span className="text-[42px] font-medium text-[#83CC61]">
                          {plan.price}
                        </span>
                        <span className="text-[#7B8893] font-normal text-sm">
                          /{plan.period}
                        </span>
                      </div>
                    </div>
                      <Image
                        src={plan.image || "/placeholder.svg"}
                        alt={plan.title}
                        className="rounded-full shadow-2xl"
                        width={80}
                        height={80}
                        data-aos="zoom-out"
                        data-aos-duration="1000"
                        data-aos-delay={`${index * 500}`}
                      />
                  </div>
                  <p className="text-[#7B8893] text-base font-normal leading-7">
                    {plan.description}
                  </p>
                </div>
              </CardHeader>
              <CardContent className="px-6 pb-4">
                <ul className="space-y-[5px] mb-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center space-x-2"
                    >
                      <Check className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-[#212529] text-[15px] font-semibold leading-6">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <button className="px-4 py-2 bg-[#0000000D] hover:bg-[#5a9e7c] hover:text-white text-[#202020] rounded-full transition-all duration-300 font-medium hover:shadow-[2px_2px_20px_0px_rgba(29,29,31,0.5)] w-full cursor-pointer">
                  Make Appointment
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
