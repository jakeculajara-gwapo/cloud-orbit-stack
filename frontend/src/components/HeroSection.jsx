import { useState, useEffect } from "react";
import * as Icons from "lucide-react";

function HeroSection() {
  const [startedRipple, setStartedRipple] = useState(false);
  const [exploreRipple, setExploreRipple] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(timer);
  }, []);

  function handleStartedClick() {
    setStartedRipple(true);
    setTimeout(() => setStartedRipple(false), 600);
  }

  function handleExploreClick() {
    setExploreRipple(true);
    setTimeout(() => setExploreRipple(false), 600);
  }

  const ArrowRight = Icons?.["ArrowRight"] || Icons.HelpCircle;
  const Users = Icons?.["Users"] || Icons.HelpCircle;
  const Star = Icons?.["Star"] || Icons.HelpCircle;
  const BookOpen = Icons?.["BookOpen"] || Icons.HelpCircle;
  const CheckCircle = Icons?.["CheckCircle"] || Icons.HelpCircle;

  return (
    <section
      className={`relative w-full overflow-hidden transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#E6F2EB] via-white to-[#fef9ec] -z-10" />
      <div className="absolute top-0 right-0 w-[480px] h-[480px] rounded-full bg-[#0B6E3F]/5 -translate-y-1/3 translate-x-1/4 -z-10" />
      <div className="absolute bottom-0 left-0 w-[320px] h-[320px] rounded-full bg-[#F4B324]/8 translate-y-1/3 -translate-x-1/4 -z-10" />
      <div className="absolute top-1/2 left-1/3 w-[200px] h-[200px] rounded-full bg-[#0B6E3F]/3 -z-10" />

      <div className="max-w-7xl mx-auto px-8 md:px-16 pt-24 pb-10">
        <div className="flex flex-col lg:flex-row items-center gap-x-12 gap-y-12">

          <div
            className={`flex-1 flex flex-col items-start gap-y-6 transition-all duration-700 delay-100 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
            }`}
          >
            <div className="inline-flex items-center gap-x-2 bg-[#0B6E3F]/10 text-[#0B6E3F] text-sm font-medium font-roboto px-4 py-2 rounded-full border border-[#0B6E3F]/20">
              <Star className="w-3.5 h-3.5 fill-[#F4B324] text-[#F4B324]" />
              <span>Holy Name University — Official Peer Tutoring</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-5xl font-extrabold font-roboto leading-tight tracking-tight text-[#0B6E3F]">
                Learn Smarter,
                <br />
                <span className="text-[#0a5c34]">Earn Rewards.</span>
              </h1>
              <p className="text-base md:text-lg text-gray-600 font-roboto font-normal max-w-md leading-relaxed">
                BrainBank connects Holy Name University students with peer tutors who've aced the courses you're taking. Grow academically and earn real academic rewards along the way.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={handleStartedClick}
                aria-label="Get Started with BrainBank"
                className={`relative overflow-hidden inline-flex items-center gap-x-2 bg-[#0B6E3F] text-white font-roboto font-semibold text-sm px-6 h-[36px] rounded-[24px] shadow-md transition-all duration-200 hover:shadow-lg hover:bg-[#0a5c34] hover:scale-[1.03] active:scale-[0.97] ${
                  startedRipple ? "scale-[0.97]" : ""
                }`}
              >
                {startedRipple && (
                  <span className="absolute inset-0 rounded-[24px] bg-white/20 animate-ping" />
                )}
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleExploreClick}
                aria-label="Explore Tutors on BrainBank"
                className={`relative overflow-hidden inline-flex items-center gap-x-2 bg-[#F4B324] text-[#1a1a1a] font-roboto font-semibold text-sm px-6 h-[36px] rounded-[24px] shadow-md transition-all duration-200 hover:shadow-lg hover:bg-[#e0a61f] hover:scale-[1.03] active:scale-[0.97] ${
                  exploreRipple ? "scale-[0.97]" : ""
                }`}
              >
                {exploreRipple && (
                  <span className="absolute inset-0 rounded-[24px] bg-white/30 animate-ping" />
                )}
                <Users className="w-4 h-4" />
                <span>Explore Tutors</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
              {[
                { icon: CheckCircle, label: "500+ Active Tutors" },
                { icon: BookOpen, label: "80+ Subjects Covered" },
                { icon: Star, label: "Earn Academic Credits" },
              ].map(({ icon: IconComp, label }) => (
                <div key={label} className="inline-flex items-center gap-x-1.5 text-gray-500 text-xs font-roboto">
                  <IconComp className="w-3.5 h-3.5 text-[#0B6E3F]" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`flex-shrink-0 flex items-center justify-center transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
            }`}
          >
            <div className="relative z-20">
              <div className="w-[320px] h-[320px] rounded-[28px] bg-white/60 backdrop-blur-[20px] border border-white/70 shadow-xl shadow-[#0B6E3F]/10 flex items-center justify-center overflow-hidden p-3">
                {!imageError ? (
                  <img
                    src="https://placehold.co/294x294/E6F2EB/0B6E3F?text=Students+Collaborating"
                    alt="Students collaborating in peer tutoring session"
                    width={294}
                    height={294}
                    className="w-full h-full object-cover rounded-[20px]"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="w-full h-full rounded-[20px] bg-[#E6F2EB] flex flex-col items-center justify-center gap-y-3">
                    <Users className="w-16 h-16 text-[#0B6E3F]/40" />
                    <p className="text-[#0B6E3F]/60 text-sm font-roboto font-medium text-center px-4">Students Collaborating</p>
                  </div>
                )}
              </div>

              <div className="absolute -top-4 -right-4 bg-white rounded-[16px] shadow-md shadow-[#0B6E3F]/10 border border-gray-100 px-4 py-2.5 flex items-center gap-x-2 z-30">
                <div className="w-2 h-2 rounded-full bg-[#0B6E3F] animate-pulse" />
                <span className="text-xs font-roboto font-semibold text-gray-700">Live Sessions</span>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-[#F4B324] rounded-[16px] shadow-md px-4 py-2.5 flex items-center gap-x-2 z-30">
                <Star className="w-3.5 h-3.5 fill-white text-white" />
                <span className="text-xs font-roboto font-bold text-white">4.9 Avg Rating</span>
              </div>

              <div className="absolute -z-10 inset-0 rounded-[32px] bg-[#0B6E3F]/6 translate-x-3 translate-y-3" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default HeroSection;
