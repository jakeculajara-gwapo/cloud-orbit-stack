import { useEffect, useRef, useState } from "react";
import * as Icons from "lucide-react";

const STATS = [
  {
    id: 1,
    value: 1240,
    label: "Tutors Signed Up",
    suffix: "+",
    icon: "Users",
    sublabel: "Verified peers ready to help",
  },
  {
    id: 2,
    value: 58700,
    label: "Points Redeemed",
    suffix: "+",
    icon: "Star",
    sublabel: "BrainCoins earned by students",
  },
  {
    id: 3,
    value: 9300,
    label: "Sessions Booked",
    suffix: "+",
    icon: "BookOpen",
    sublabel: "Across all campus departments",
  },
  {
    id: 4,
    value: 96,
    label: "Satisfaction Rate",
    suffix: "%",
    icon: "ThumbsUp",
    sublabel: "Students who'd recommend BrainBank",
  },
];

function useCountUp(target, duration, active) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);

  return count;
}

function StatCard({ stat, active, index }) {
  const count = useCountUp(stat.value, 1800, active);
  const IconComponent = Icons?.[stat.icon] || Icons.HelpCircle;
  const formattedCount = count.toLocaleString();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={[
        "flex flex-col items-center justify-center bg-white rounded-[24px] px-8 py-10 shadow-md gap-4 flex-1 min-w-[180px] transition-all duration-500 ease-out",
        hovered ? "shadow-xl -translate-y-1.5" : "shadow-md translate-y-0",
        active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7",
      ].join(" ")}
      style={{ transitionDelay: `${index * 120}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`${stat.label}: ${stat.value}${stat.suffix}`}
    >
      <div
        className={[
          "flex items-center justify-center w-14 h-14 rounded-full transition-colors duration-300",
          hovered ? "bg-[#0B6E3F]" : "bg-[#E6F2EB]",
        ].join(" ")}
      >
        <IconComponent
          size={26}
          strokeWidth={2}
          className={[
            "transition-colors duration-300",
            hovered ? "text-white" : "text-[#0B6E3F]",
          ].join(" ")}
          aria-hidden="true"
        />
      </div>
      <div className="flex flex-col items-center gap-1">
        <span className="text-4xl font-bold leading-none text-[#0B6E3F] tabular-nums tracking-tight font-roboto">
          {formattedCount}
          <span className="text-3xl">{stat.suffix}</span>
        </span>
        <span className="text-sm font-bold uppercase tracking-widest text-[#F4B324] text-center leading-snug font-roboto">
          {stat.label}
        </span>
        <span className="text-xs text-gray-400 text-center font-roboto mt-0.5">
          {stat.sublabel}
        </span>
      </div>
    </div>
  );
}

export default function StatsSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="w-full bg-[#E6F2EB] py-20 md:py-28 px-8 md:px-16"
      aria-labelledby="stats-heading"
    >
      <div className="max-w-screen-xl mx-auto flex flex-col items-center gap-14">
        <div
          className={[
            "flex flex-col items-center gap-3 text-center transition-all duration-700",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
          ].join(" ")}
        >
          <span
            className="text-xs font-semibold uppercase tracking-widest text-[#F4B324] bg-amber-50 border border-amber-200 rounded-full px-5 py-1.5 font-roboto"
            aria-hidden="true"
          >
            By the Numbers
          </span>
          <h2
            id="stats-heading"
            className="text-3xl md:text-5xl font-bold text-[#0B6E3F] leading-tight tracking-tight font-roboto"
          >
            BrainBank at Holy Name University
          </h2>
          <p className="text-base md:text-lg text-[#0B6E3F]/70 max-w-lg leading-relaxed font-roboto">
            Real students. Real results. See the traction our peer tutoring platform has built on campus.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-stretch gap-5 md:gap-6 w-full">
          {STATS.map((stat, index) => (
            <StatCard
              key={stat.id}
              stat={stat}
              active={visible}
              index={index}
            />
          ))}
        </div>

        <div
          className={[
            "flex justify-center transition-all duration-700 delay-600",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
          ].join(" ")}
        >
          <div className="inline-flex items-center gap-3 bg-white rounded-full px-6 py-3 shadow-md border border-[#0B6E3F]/10">
            {React.createElement(Icons?.["TrendingUp"] || Icons.HelpCircle, {
              size: 16,
              className: "text-[#0B6E3F]",
            })}
            <span className="font-roboto text-sm font-semibold text-[#0B6E3F]">
              Growing by 12% each semester
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from "react";
