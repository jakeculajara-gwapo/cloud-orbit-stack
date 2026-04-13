import { faker } from "@faker-js/faker";
import * as Icons from "lucide-react";
import { useState } from "react";

const generateTestimonials = () => [
  {
    id: faker.string.uuid(),
    quote:
      "BrainBank completely changed how I approach my coursework. Having a peer tutor who actually understands the pressure of exams made all the difference. My GPA went from a 2.8 to a 3.6 in one semester.",
    name: "Maria Santos",
    major: "Biology, Junior",
    avatar: "https://placehold.co/64x64/E6F2EB/0B6E3F?text=MS",
    reward: "Earned 240 BrainCoins",
  },
  {
    id: faker.string.uuid(),
    quote:
      "I was struggling with Organic Chemistry and thought I'd have to drop the class. My BrainBank tutor not only helped me pass—I finished with a B+. The reward points made it feel like a win on both sides.",
    name: "James Villanueva",
    major: "Pre-Med, Sophomore",
    avatar: "https://placehold.co/64x64/E6F2EB/0B6E3F?text=JV",
    reward: "Earned 180 BrainCoins",
  },
  {
    id: faker.string.uuid(),
    quote:
      "Tutoring through BrainBank gave me confidence I didn't know I had. I started as a student getting help, and now I tutor others in Statistics. The academic rewards program is genuinely motivating.",
    name: "Aisha Reyes",
    major: "Mathematics, Senior",
    avatar: "https://placehold.co/64x64/E6F2EB/0B6E3F?text=AR",
    reward: "Top Tutor — 520 BrainCoins",
  },
];

const testimonials = generateTestimonials();

function TestimonialCard({ testimonial, index }) {
  const [hovered, setHovered] = useState(false);
  const QuoteIcon = Icons["Quote"] || Icons["HelpCircle"];
  const StarIcon = Icons["Star"] || Icons["HelpCircle"];
  const GiftIcon = Icons["Gift"] || Icons["HelpCircle"];

  return (
    <div
      className={`relative flex-shrink-0 w-[320px] md:w-auto md:flex-1 rounded-[24px] bg-white/90 backdrop-blur-[8px] shadow-md border border-white/60 p-8 flex flex-col gap-5 transition-all duration-300 ${
        hovered ? "shadow-lg -translate-y-1" : "shadow-md"
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{}}
    >
      <div className="absolute top-6 right-7 opacity-10">
        <QuoteIcon size={48} strokeWidth={1.5} className="text-[#0B6E3F]" />
      </div>

      <div className="flex items-center gap-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          width={64}
          height={64}
          className="w-16 h-16 rounded-full object-cover ring-2 ring-[#F4B324]/40 flex-shrink-0"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/64x64/E6F2EB/0B6E3F?text=HN";
          }}
        />
        <div className="flex flex-col gap-0.5">
          <span className="font-roboto font-semibold text-base text-[#0B6E3F] leading-tight">
            {testimonial.name}
          </span>
          <span className="font-roboto text-sm text-gray-500 leading-tight">
            {testimonial.major}
          </span>
          <div className="flex items-center gap-1 mt-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <StarIcon
                key={i}
                size={12}
                className="text-[#F4B324] fill-[#F4B324]"
              />
            ))}
          </div>
        </div>
      </div>

      <p className="font-roboto italic text-gray-700 text-sm leading-relaxed flex-1">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      <div className="flex items-center gap-2 pt-2 border-t border-[#E6F2EB]">
        <GiftIcon size={14} className="text-[#F4B324] flex-shrink-0" />
        <span className="font-roboto text-xs font-medium text-[#F4B324]">
          {testimonial.reward}
        </span>
      </div>
    </div>
  );
}

function TestimonialsSection() {
  const UsersIcon = Icons["Users"] || Icons["HelpCircle"];

  return (
    <section className="w-full py-16 md:py-24 relative overflow-hidden bg-gradient-to-br from-[#E6F2EB] via-white to-[#fdf8ec]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-[#0B6E3F]/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#F4B324]/8 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[#E6F2EB]/60 blur-2xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8">
        <div className="flex flex-col items-center text-center gap-4 mb-12">
          <div className="inline-flex items-center gap-2 bg-[#0B6E3F]/10 text-[#0B6E3F] rounded-full px-4 py-1.5">
            <UsersIcon size={14} strokeWidth={2} />
            <span className="font-roboto text-xs font-semibold tracking-wide uppercase">
              Student Voices
            </span>
          </div>
          <h2 className="font-roboto font-bold text-3xl md:text-4xl text-gray-900 leading-tight tracking-tight">
            Real Students.{" "}
            <span className="text-[#0B6E3F]">Real Results.</span>
          </h2>
          <p className="font-roboto text-gray-500 text-base md:text-lg max-w-xl leading-relaxed">
            Holy Name University students share how BrainBank peer tutoring
            transformed their academic journey.
          </p>
        </div>

        <div className="flex md:hidden w-full overflow-x-auto pb-4 gap-4 snap-x snap-mandatory scrollbar-hide">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.id} className="snap-start">
              <TestimonialCard testimonial={testimonial} index={index} />
            </div>
          ))}
        </div>

        <div className="hidden md:flex flex-row gap-6 items-stretch">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-[#E6F2EB] rounded-full px-6 py-3 shadow-sm">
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
              <span className="font-semibold text-[#0B6E3F]">200+</span> HNU
              students already enrolled
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
