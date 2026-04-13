import { useEffect, useRef, useState } from "react";
import * as Icons from "lucide-react";

const STATS = [
  {
    id: 1,
    value: 1240,
    label: "Tutors Signed Up",
    suffix: "+",
    icon: "Users",
  },
  {
    id: 2,
    value: 58700,
    label: "Points Redeemed",
    suffix: "+",
    icon: "Star",
  },
  {
    id: 3,
    value: 9300,
    label: "Sessions Booked",
    suffix: "+",
    icon: "BookOpen",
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

  return (
    <div
      className="flex flex-col items-center justify-center bg-white rounded-3xl px-10 py-10 shadow-md gap-4 min-w-[220px] max-w-xs w-full transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-1"
      style={{
        opacity: active ? 1 : 0,
        transform: active ? `translateY(0)` : `translateY(28px)`,
        transitionDelay: `${index * 120}ms`,
      }}
      aria-label={`${stat.label}: ${stat.value}${stat.suffix}`}
    >
      <div className="flex items-center justify-center w-14 h-14 rounded-full bg-[#E6F2EB] mb-1">
        <IconComponent
          size={26}
          strokeWidth={2}
          className="text-[#0B6E3F]"
          aria-hidden="true"
        />
      </div>
      <span className="text-4xl font-bold leading-none text-[#0B6E3F] tabular-nums tracking-tight">
        {formattedCount}
        <span className="text-3xl">{stat.suffix}</span>
      </span>
      <span className="text-xs font-semibold uppercase tracking-widest text-[#F4B324] text-center leading-snug">
        {stat.label}
      </span>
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
      { threshold: 0.25 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="w-full bg-[#E6F2EB] py-20 px-6 md:px-16"
      aria-labelledby="stats-heading"
    >
      <div className="max-w-screen-xl mx-auto flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-3 text-center">
          <span
            className="text-xs font-semibold uppercase tracking-widest text-[#F4B324]"
            aria-hidden="true"
          >
            By the Numbers
          </span>
          <h2
            id="stats-heading"
            className="text-3xl md:text-4xl font-bold text-[#0B6E3F] leading-tight tracking-tight"
          >
            BrainBank at Holy Name University
          </h2>
          <p className="text-sm md:text-base text-[#0B6E3F]/70 max-w-md leading-relaxed">
            Real students. Real results. See the traction our peer tutoring
            platform has built on campus.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-stretch gap-6 md:gap-10 w-full">
          {STATS.map((stat, index) => (
            <StatCard
              key={stat.id}
              stat={stat}
              active={visible}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
