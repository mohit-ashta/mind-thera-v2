"use client";

export default function Stats() {
  const stats = [
    { value: "6250+", label: "Happy Customers" },
    { value: "3200+", label: "Successfull Therapy" },
    { value: "20+", label: "Years of Experience" },
    { value: "15+", label: "Specialist" },
  ];

  return (
    <section className="bg-[#83cc61] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <h3 className="text-[40px] font-medium text-white">{stat.value}</h3>
              <p className="mt-2 [40px] font-medium text-white">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
 // <CountUp start={0} end={stat.value} duration={2.75}  />