import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "1",
    title: "Orientation",
    description:
      "Qui culpa qui consequat officia cillum quis irure aliquip ut dolore sit eu culpa ut irure nisi occaecat.",
  },
  {
    number: "2",
    title: "Identification",
    description:
      "Qui culpa qui consequat officia cillum quis irure aliquip ut dolore sit eu culpa ut irure nisi occaecat.",
  },
  {
    number: "3",
    title: "Exploration",
    description:
      "Qui culpa qui consequat officia cillum quis irure aliquip ut dolore sit eu culpa ut irure nisi occaecat.",
  },
  {
    number: "4",
    title: "Resolution",
    description:
      "Qui culpa qui consequat officia cillum quis irure aliquip ut dolore sit eu culpa ut irure nisi occaecat.",
  },
];

export default function ProcessSection() {
  return (
    <section className="bg-[url('/hero-img.webp')] bg-cover bg-start bg-no-repeat bg-fixed py-[120px] my-[122px]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center bg-[#FFFFFF1A] h-[33px] px-3.5 rounded-full text-sm font-bold mb-2 text-[#FFFFFF]"
            data-aos="fade-up"
          >
            <span>Services Process</span>
          </div>
          <h2
            className="text-[42px] font-medium text-white mb-5"
            data-aos="fade-up"
          >
            How It
            <span className="font-allison font-normal text-[#83cc61] ml-2 text-[53px]">
              Works
            </span>
          </h2>
          <p className="text-[#F5F5F7] max-w-[576px] mx-auto leading-normal mb-5">
            Qui culpa qui consequat officia cillum quis irure aliquip ut dolore
            sit eu culpa ut irure nisi occaecat dolore adipisicing do pariatur.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="text-start"
              data-aos="fade-left"
              data-aos-duration="1000"
              data-aos-delay={`${index * 200}`}
            >
              <div className="relative mb-2">
                <div className="w-[72px] h-[33px] bg-[#5A9E7C] rounded-2xl flex items-center justify-center mr-auto">
                  <span className="text-sm font-heading font-bold text-accent-foreground px-3.5">
                    Step {step.number}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute top-3 -right-0 w-6 h-6 text-white/60" />
                )}
              </div>
              <h3 className="text-xl font-normal text-white mb-2.5">
                {step.title}
              </h3>
              <p className="text-sm font-normal text-[#F5F5F7]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
