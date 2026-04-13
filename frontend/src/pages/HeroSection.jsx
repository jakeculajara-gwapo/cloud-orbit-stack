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
    window.location.href = "/signup";
  }

  function handleExploreClick() {
    setExploreRipple(true);
    setTimeout(() => setExploreRipple(false), 600);
    const el = document.getElementById("features");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  const ArrowRight = Icons?.["ArrowRight"] || Icons.HelpCircle;
  const Users = Icons?.["Users"] || Icons.HelpCircle;
  const Star = Icons?.["Star"] || Icons.HelpCircle;
  const BookOpen = Icons?.["BookOpen"] || Icons.HelpCircle;
  const CheckCircle = Icons?.["CheckCircle"] || Icons.HelpCircle;
  const Sparkles = Icons?.["Sparkles"] || Icons.HelpCircle;

  return (
    <section
      className={[
        "relative w-full overflow-hidden transition-all duration-700",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
      ].join(" ")}
      aria-label="Hero section"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#E6F2EB] via-white to-[#fef9ec] -z-10" />
      <div className="absolute top-0 right-0 w-[560px] h-[560px] rounded-full bg-[#0B6E3F]/5 -translate-y-1/3 translate-x-1/4 -z-10" />
      <div className="absolute bottom-0 left-0 w-[360px] h-[360px] rounded-full bg-[#F4B324]/8 translate-y-1/3 -translate-x-1/4 -z-10" />
      <div className="absolute top-1/3 left-1/3 w-[240px] h-[240px] rounded-full bg-[#0B6E3F]/4 -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[160px] h-[160px] rounded-full bg-[#F4B324]/10 -z-10" />

      <div className="max-w-screen-xl mx-auto px-8 md:px-16 pt-12 pb-16 md:pt-16 md:pb-24">
        <div className="flex flex-col lg:flex-row items-center gap-x-16 gap-y-14">

          <div
            className={[
              "flex-1 flex flex-col items-center lg:items-start gap-y-7 text-center lg:text-left transition-all duration-700 delay-100",
              visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6",
            ].join(" ")}
          >
            <div className="inline-flex items-center gap-x-2 bg-[#0B6E3F]/10 text-[#0B6E3F] text-sm font-medium font-roboto px-4 py-2 rounded-full border border-[#0B6E3F]/20">
              <Sparkles className="w-3.5 h-3.5 text-[#F4B324]" />
              <span>Holy Name University — Official Peer Tutoring</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-extrabold font-roboto leading-tight tracking-tight text-[#0B6E3F]">
                Learn Smarter,
                <br />
                <span
                  className={[
                    "inline-block transition-all duration-700 delay-300",
                    visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
                  ].join(" ")}
                >
                  Earn{" "}
                  <span className="relative">
                    <span className="relative z-10 text-[#F4B324]">Rewards.</span>
                    <span className="absolute bottom-1 left-0 w-full h-3 bg-[#F4B324]/15 rounded-full -z-0" />
                  </span>
                </span>
              </h1>
              <p
                className={[
                  "text-base md:text-lg text-gray-600 font-roboto font-normal max-w-lg leading-relaxed transition-all duration-700 delay-400",
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
                ].join(" ")}
              >
                BrainBank connects Holy Name University students with peer tutors who&apos;ve aced the courses you&apos;re taking. Grow academically and earn real academic rewards along the way.
              </p>
            </div>

            <div
              className={[
                "flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1 transition-all duration-700 delay-500",
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
              ].join(" ")}
            >
              <button
                onClick={handleStartedClick}
                aria-label="Get Started with BrainBank"
                className={[
                  "relative overflow-hidden inline-flex items-center gap-x-2 bg-[#0B6E3F] text-white font-roboto font-semibold text-sm px-7 h-12 rounded-full shadow-md transition-all duration-200 hover:shadow-xl hover:bg-[#0a5c34] hover:scale-[1.03] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E3F] focus-visible:ring-offset-2",
                  startedRipple ? "scale-[0.97]" : "",
                ].join(" ")}
              >
                {startedRipple && (
                  <span className="absolute inset-0 rounded-full bg-white/20 animate-ping" />
                )}
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleExploreClick}
                aria-label="Explore Features on BrainBank"
                className={[
                  "relative overflow-hidden inline-flex items-center gap-x-2 bg-[#F4B324] text-[#1a1a1a] font-roboto font-semibold text-sm px-7 h-12 rounded-full shadow-md transition-all duration-200 hover:shadow-xl hover:bg-[#e0a61f] hover:scale-[1.03] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B324] focus-visible:ring-offset-2",
                  exploreRipple ? "scale-[0.97]" : "",
                ].join(" ")}
              >
                {exploreRipple && (
                  <span className="absolute inset-0 rounded-full bg-white/30 animate-ping" />
                )}
                <BookOpen className="w-4 h-4" />
                <span>Explore Features</span>
              </button>
            </div>

            <div
              className={[
                "flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 transition-all duration-700 delay-600",
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
              ].join(" ")}
            >
              {[
                { icon: CheckCircle, label: "500+ Active Tutors" },
                { icon: BookOpen, label: "80+ Subjects Covered" },
                { icon: Star, label: "Earn Academic Credits" },
              ].map(({ icon: IconComp, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-x-1.5 text-gray-500 text-xs font-roboto"
                >
                  <IconComp className="w-3.5 h-3.5 text-[#0B6E3F]" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className={[
              "flex-shrink-0 flex items-center justify-center transition-all duration-700 delay-200",
              visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6",
            ].join(" ")}
          >
            <div className="relative z-20">
              <div className="w-[340px] h-[340px] md:w-[400px] md:h-[400px] rounded-[32px] bg-white/70 backdrop-blur-[20px] border border-white/80 shadow-2xl shadow-[#0B6E3F]/12 flex items-center justify-center overflow-hidden p-3">
                {!imageError ? (
                  <img
                    src="https://placehold.co/380x380/E6F2EB/0B6E3F?text=Students+Collaborating"
                    alt="Students collaborating in a peer tutoring session at Holy Name University"
                    width={380}
                    height={380}
                    className="w-full h-full object-cover rounded-[24px]"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="w-full h-full rounded-[24px] bg-[#E6F2EB] flex flex-col items-center justify-center gap-y-4">
                    <Users className="w-20 h-20 text-[#0B6E3F]/30" />
                    <p className="text-[#0B6E3F]/60 text-sm font-roboto font-medium text-center px-6">
                      Students Collaborating
                    </p>
                  </div>
                )}
              </div>

              <div className="absolute -top-4 -right-5 bg-white rounded-[16px] shadow-lg shadow-[#0B6E3F]/10 border border-gray-100 px-4 py-2.5 flex items-center gap-x-2 z-30">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-roboto font-bold text-gray-700">Live Sessions</span>
              </div>

              <div className="absolute -bottom-4 -left-5 bg-[#F4B324] rounded-[16px] shadow-lg px-4 py-2.5 flex items-center gap-x-2 z-30">
                <Star className="w-3.5 h-3.5 fill-white text-white" />
                <span className="text-xs font-roboto font-bold text-white">4.9 Avg Rating</span>
              </div>

              <div className="absolute top-1/2 -left-8 -translate-y-1/2 bg-white rounded-[14px] shadow-md border border-gray-100 px-3 py-2 flex items-center gap-x-2 z-30">
                <Users className="w-3.5 h-3.5 text-[#0B6E3F]" />
                <span className="text-xs font-roboto font-semibold text-gray-700">500+ Tutors</span>
              </div>

              <div className="absolute -z-10 inset-0 rounded-[40px] bg-[#0B6E3F]/8 translate-x-4 translate-y-4" />
            </div>
          </div>

        </div>

        <div
          className={[
            "mt-16 pt-10 border-t border-[#0B6E3F]/10 transition-all duration-700 delay-700",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
          ].join(" ")}
        >
          <p className="text-center text-xs font-roboto font-semibold tracking-widest uppercase text-gray-400 mb-8">
            Trusted by departments across campus
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {[
              "College of Sciences",
              "School of Business",
              "College of Arts",
              "School of Nursing",
              "College of Education",
            ].map((dept) => (
              <span
                key={dept}
                className="text-sm font-roboto font-semibold text-[#0B6E3F]/40 hover:text-[#0B6E3F]/70 transition-colors duration-200 cursor-default"
              >
                {dept}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
