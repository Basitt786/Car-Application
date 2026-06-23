"use client";
import CountUp from "react-countup";

export default function StatsSection() {
  const stats = [
    {
      value: 500,
      suffix: "+",
      label: "CARBON COMPONENTS",
    },
    {
      value: 2000,
      suffix: "+",
      label: "PREMIUM PARTS",
    },
    {
      value: 30000,
      suffix: "+",
      label: "BUILDS COMPLETED",
    },
  ];

  return (
    <section className="bg-zinc-950 text-white py-12 border-y border-zinc-900">
      <div className="max-w-5xl mx-auto px-2 sm:px-6">
        <div className="grid grid-cols-3 md:gap-0 text-center items-center">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`flex flex-col items-center justify-center space-y-1 sm:space-y-2 py-4 px-1 sm:px-4
                ${index !== stats.length - 1 ? "border-r border- from-red-600 via-red-400 to-transparent " : ""}`}
            >
              <div className="text-xl sm:text-3xl md:text-5xl font-extrabold tracking-tight font-serif text-zinc-100">
                <CountUp
                  end={stat.value}
                  duration={2.5}
                  enableScrollSpy
                  scrollSpyOnce
                />
                <span>{stat.suffix}</span>
              </div>

              <p className="text-[7px] sm:text-[10px] md:text-xs font-bold tracking-widest text-red-500 uppercase leading-tight">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}