import { faker } from "@faker-js/faker";
import * as Icons from "lucide-react";
import { useState, useEffect, useRef } from "react";

const generateTestimonials = () => [
  {
    id: faker?.string?.uuid?.() || "t1",
    quote:
      "BrainBank completely changed how I approach my coursework. Having a peer tutor who actually understands the pressure of exams made all the difference. My GPA went from a 2.8 to a 3.6 in one semester.",
    name: "Maria Santos",
    major: "Biology, Junior",
    avatar: "https://placehold.co/64x64/E6F2EB/0B6E3F?text=MS",
    reward: "Earned 240 BrainCoins",
    stars: 5,
  },
  {
    id: faker?.string?.uuid?.() || "t2",
    quote:
      "I was struggling with Organic Chemistry and thought I'd have to drop the class. My BrainBank tutor not only helped me pass—I finished with a B+. The reward points made it feel like a win on both sides.",
    name: "James Villanueva",
    major: "Pre-Med, Sophomore",
    avatar: "https://placehold.co/64x64/E6F2EB/0B6E3F?text=JV",
    reward: "Earned 180 BrainCoins",
    stars: 5,
  },
  {
    id: faker?.string?.uuid?.() || "t3",
    quote:
      "Tutoring through BrainBank gave me confidence I didn't know I had. I started as a student getting help, and now I tutor others in Statistics. The academic rewards program is genuinely motivating.",
    name: "Aisha Reyes",
    major: "Mathematics, Senior",
    avatar: "https://placehold.co/64x64/E6F2EB/0B6E3F?text=AR",
    reward: "Top Tutor — 520 BrainCoins",
    stars: 5,
  },
];

const testimonials = generateTestimonials();

function TestimonialCard({ testimonial, visible, index }) {
  const [hovered, setHovered] = useState(false);
  const QuoteIcon = Icons?.["Quote"] || Icons["HelpCircle"];
  const StarIcon = Icons?.["Star"] || Icons["HelpCircle"];
  const GiftIcon = Icons?.["Gift"] || Icons["HelpCircle"];

  return (
    <div
      className={[
        "relative flex-shrink-0 w-[300px] md:w-auto md:flex-1 rounded-[24px] bg-white shadow-md border border-[#E6F2EB] p-8 flex flex-col gap-5 transition-all duration-500 ease-out",
        hovered ? "shadow-xl -translate-y-1.5" : "shadow-md translate-y-0",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
      ].join(" ")}
      style={{ transitionDelay: `${index * 120}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="absolute top-6 right-7 opacity-8 pointer-events-none">
        <QuoteIcon size={48} strokeWidth={1.5} className="text-[#0B6E3F]" />
      </div>

      <div className="flex items-center gap-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          width={56}
          height={56}
          className="w-14 h-14 rounded-full object-cover ring-2 ring-[#F4B324]/50 flex-shrink-0"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/56x56/E6F2EB/0B6E3F?text=HN";
          }}
        />
        <div className="flex flex-col gap-0.5">
          <span className="font-roboto font-bold text-base text-[#0B6E3F] leading-tight">
            {testimonial.name}
          </span>
          <span className="font-roboto text-sm text-gray-500 leading-tight">
            {testimonial.major}
          </span>
          <div className="flex items-center gap-0.5 mt-1.5">
            {Array.from({ length: testimonial.stars }, (_, i) => (
              <StarIcon
                key={i}
                size={11}
                className="text-[#F4B324] fill-[#F4B324]"
              />
            ))}
          </div>
        </div>
      </div>

      <p className="font-roboto italic text-gray-700 text-sm leading-relaxed flex-1">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      <div className="flex items-center gap-2 pt-3 border-t border-[#E6F2EB]">
        <GiftIcon size={14} className="text-[#F4B324] flex-shrink-0" />
        <span className="font-roboto text-xs font-semibold text-[#F4B324]">
          {testimonial.reward}
        </span>
      </div>
    </div>
  );
}

function TestimonialsSection() {
  const UsersIcon = Icons?.["Users"] || Icons["HelpCircle"];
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
      ref={sectionRef}
      id="testimonials"
      className="w-full py-20 md:py-32 relative overflow-hidden bg-gradient-to-br from-white via-[#E6F2EB]/50 to-[#fdf8ec]"
      aria-labelledby="testimonials-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#0B6E3F]/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-[#F4B324]/6 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-8 md:px-16">
        <div
          className={[
            "flex flex-col items-center text-center gap-4 mb-14 transition-all duration-700",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
          ].join(" ")}
        >
          <div className="inline-flex items-center gap-2 bg-[#0B6E3F]/10 text-[#0B6E3F] rounded-full px-4 py-1.5">
            <UsersIcon size={14} strokeWidth={2} />
            <span className="font-roboto text-xs font-bold tracking-widest uppercase">
              Student Voices
            </span>
          </div>
          <h2
            id="testimonials-heading"
            className="font-roboto font-bold text-3xl md:text-5xl text-gray-900 leading-tight tracking-tight"
          >
            Real Students.{" "}
            <span className="text-[#0B6E3F]">Real Results.</span>
          </h2>
          <p className="font-roboto text-gray-500 text-base md:text-lg max-w-xl leading-relaxed">
            Holy Name University students share how BrainBank peer tutoring
            transformed their academic journey.
          </p>
        </div>

        <div className="flex md:hidden w-full overflow-x-auto pb-4 gap-4 snap-x snap-mandatory">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.id} className="snap-start">
              <TestimonialCard
                testimonial={testimonial}
                index={index}
                visible={visible}
              />
            </div>
          ))}
        </div>

        <div className="hidden md:flex flex-row gap-6 items-stretch">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
              visible={visible}
            />
          ))}
        </div>

        <div
          className={[
            "flex justify-center mt-12 transition-all duration-700 delay-500",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
          ].join(" ")}
        >
          <div className="inline-flex items-center gap-3 bg-white border border-[#E6F2EB] rounded-full px-6 py-3 shadow-md">
            <div className="flex -space-x-2">
              {["AS", "BT", "CU"].map((initials) => (
                <img
                  key={initials}
                  src={`https://placehold.co/32x32/E6F2EB/0B6E3F?text=${initials}`}
                  alt={initials}
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full ring-2 ring-white object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/32x32/E6F2EB/0B6E3F?text=HN";
                  }}
                />
              ))}
            </div>
            <span className="font-roboto text-sm text-gray-600">
              <span className="font-bold text-[#0B6E3F]">200+</span> HNU
              students already enrolled
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
