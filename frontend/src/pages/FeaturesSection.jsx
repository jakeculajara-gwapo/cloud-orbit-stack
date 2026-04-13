import { useEffect, useRef, useState } from "react";
import * as Icons from "lucide-react";

const features = [
  {
    iconName: "Users",
    title: "Peer Tutoring",
    description:
      "Connect with verified Holy Name University peers who excel in your subject. Schedule one-on-one or group sessions that fit your academic calendar.",
    tag: "Core",
  },
  {
    iconName: "BarChart2",
    title: "Academic Tracking",
    description:
      "Monitor your progress with real-time dashboards. Track session hours, grade improvements, and milestones earned across every course.",
    tag: "Analytics",
  },
  {
    iconName: "Award",
    title: "Tuition Rewards",
    description:
      "Earn BrainBank credits redeemable toward tuition and campus fees. Every tutoring session—attended or hosted—contributes to your reward balance.",
    tag: "Rewards",
  },
  {
    iconName: "ShieldCheck",
    title: "Secure Platform",
    description:
      "Your academic data and personal information are protected by enterprise-grade security. FERPA-compliant and built for institutional trust.",
    tag: "Security",
  },
];

function FeatureCard({ iconName, title, description, tag, index, visible }) {
  const [hovered, setHovered] = useState(false);
  const Icon = Icons[iconName] || Icons.HelpCircle;

  return (
    <div
      className={[
        "bg-white rounded-[24px] shadow-md p-8 md:p-10 flex flex-col gap-5 transition-all duration-500 ease-out cursor-default",
        hovered ? "shadow-xl -translate-y-1" : "shadow-md translate-y-0",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
      ].join(" ")}
      style={{ transitionDelay: `${index * 100}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex items-start justify-between">
        <div
          className={[
            "w-14 h-14 rounded-full flex items-center justify-center transition-colors duration-300",
            hovered ? "bg-[#0B6E3F]" : "bg-[#E6F2EB]",
          ].join(" ")}
        >
          <Icon
            className={[
              "transition-colors duration-300",
              hovered ? "text-white" : "text-[#0B6E3F]",
            ].join(" ")}
            size={26}
            strokeWidth={1.75}
          />
        </div>
        <span
          className={[
            "text-xs font-roboto font-semibold tracking-widest uppercase px-3 py-1 rounded-full border transition-colors duration-300",
            hovered
              ? "bg-[#F4B324]/10 border-[#F4B324]/30 text-[#F4B324]"
              : "bg-[#E6F2EB] border-[#0B6E3F]/10 text-[#0B6E3F]/60",
          ].join(" ")}
        >
          {tag}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-roboto font-bold text-xl text-[#0B6E3F] leading-snug">
          {title}
        </h3>
        <p className="font-roboto text-base text-gray-600 leading-relaxed">
          {description}
        </p>
      </div>
      <div
        className={[
          "mt-auto flex items-center gap-2 text-sm font-roboto font-semibold transition-all duration-300",
          hovered ? "text-[#0B6E3F] translate-x-1" : "text-[#0B6E3F]/40",
        ].join(" ")}
      >
        <span>Learn more</span>
        {React.createElement(Icons?.["ArrowRight"] || Icons.HelpCircle, { size: 14 })}
      </div>
    </div>
  );
}

import React from "react";

function FeaturesSection() {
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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="w-full py-20 md:py-32 bg-gradient-to-b from-[#E6F2EB] via-white to-white"
      aria-labelledby="features-heading"
    >
      <div className="max-w-screen-xl mx-auto px-8 md:px-16">
        <div
          className={[
            "text-center mb-16 flex flex-col items-center gap-4 transition-all duration-700",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
          ].join(" ")}
        >
          <span className="inline-block font-roboto text-sm font-semibold tracking-widest uppercase text-[#F4B324] bg-amber-50 border border-amber-200 rounded-full px-5 py-1.5">
            Why BrainBank
          </span>
          <h2
            id="features-heading"
            className="font-roboto font-bold text-4xl md:text-5xl text-[#0B6E3F] leading-tight"
          >
            Everything you need to
            <br className="hidden md:block" /> excel academically
          </h2>
          <p className="font-roboto text-lg text-gray-500 max-w-xl leading-relaxed">
            BrainBank brings Holy Name University students together—turning academic support into a rewarding, measurable experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              iconName={feature.iconName}
              title={feature.title}
              description={feature.description}
              tag={feature.tag}
              index={index}
              visible={visible}
            />
          ))}
        </div>

        <div
          className={[
            "mt-14 flex justify-center transition-all duration-700 delay-500",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
          ].join(" ")}
        >
          <a
            href="/signup"
            className="inline-flex items-center gap-x-2 bg-[#0B6E3F] text-white font-roboto font-semibold text-sm px-8 h-12 rounded-full shadow-md hover:shadow-xl hover:bg-[#0a5c34] hover:scale-[1.03] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E3F] focus-visible:ring-offset-2"
            aria-label="Start using BrainBank features"
          >
            {React.createElement(Icons?.["Rocket"] || Icons.HelpCircle, { size: 16 })}
            <span>Start For Free</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
