import { Button } from "@/components/ui/button";

export default function AboutSection() {
  return (
    <section id="about" className="">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Images Grid */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-6">
              <img
                src="about1.webp"
                alt="Therapy session"
                className="w-44 h-44 object-cover rounded-lg ms-auto"
                data-aos="zoom-out"
                data-aos-duration="1000"
              />
              <img
                src="about3.webp"
                alt="Group therapy"
                className="w-full h-64 object-cover rounded-lg"
                data-aos="zoom-out"
                data-aos-duration="1000"
              />
            </div>
            <div className="space-y-6">
              <img
                src="about2.webp"
                alt="Consultation"
                className="w-full h-60 object-cover rounded-lg"
                data-aos="zoom-out"
                data-aos-duration="1000"
              />
              <img
                src="about4.webp"
                alt="Therapy session"
                className="w-44 h-48 object-cover rounded-lg mr-auto"
                data-aos="zoom-out"
                data-aos-duration="1000"
              />
            </div>
          </div>

          {/* Content */}
          <div className="">
            <div className="inline-flex items-center bg-[#e1ffd4] h-[33px] px-3.5 rounded-full text-sm font-bold mb-4">
              <span>Welcome </span>
            </div>
            <h2 className="text-3xl md:text-[42px] font-medium text-foreground mb-5">
              Transform Your
              <br />
              <span className="font-allison font-normal text-[42px] text-[#83cc61] mt-2">
                Mental Health
              </span>
            </h2>
            <p className="text-[#7B8893] text-base font-normal leading-7 max-w-[575px] mx-auto mb-5">
              Located in New York, NY, Mindthera specializes in providing
              top-notch psychotherapy services. Our team of experienced
              professionals is dedicated to helping you achieve mental wellness
              and personal growth. Trust Mindthera for all your psychotherapy
              needs.
            </p>
            <button className="px-4 py-2 bg-[#5a9e7c] text-white rounded-full transition-all duration-300 font-medium hover:shadow-[2px_2px_20px_0px_rgba(29,29,31,0.5)]">
              About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
