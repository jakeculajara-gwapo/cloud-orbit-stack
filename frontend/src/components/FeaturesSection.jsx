import * as Icons from "lucide-react";

const features = [
  {
    iconName: "Users",
    title: "Peer Tutoring",
    description:
      "Connect with verified Holy Name University peers who excel in your subject. Schedule one-on-one or group sessions that fit your academic calendar.",
  },
  {
    iconName: "BarChart2",
    title: "Academic Tracking",
    description:
      "Monitor your progress with real-time dashboards. Track session hours, grade improvements, and milestones earned across every course.",
  },
  {
    iconName: "Award",
    title: "Tuition Rewards",
    description:
      "Earn BrainBank credits redeemable toward tuition and campus fees. Every tutoring session—attended or hosted—contributes to your reward balance.",
  },
  {
    iconName: "ShieldCheck",
    title: "Secure Platform",
    description:
      "Your academic data and personal information are protected by enterprise-grade security. FERPA-compliant and built for institutional trust.",
  },
];

function FeatureCard({ iconName, title, description }) {
  const Icon = Icons[iconName] || Icons.HelpCircle;

  return (
    <div className="bg-white rounded-[24px] shadow-md p-10 grid gap-5 hover:shadow-lg transition-shadow duration-300 group">
      <div className="w-14 h-14 rounded-full bg-[#E6F2EB] flex items-center justify-center group-hover:bg-[#F4B324] transition-colors duration-300">
        <Icon
          className="text-[#0B6E3F] group-hover:text-white transition-colors duration-300"
          size={26}
          strokeWidth={1.75}
        />
      </div>
      <div className="grid gap-2">
        <h3 className="font-roboto font-bold text-xl text-[#0B6E3F] leading-snug">
          {title}
        </h3>
        <p className="font-roboto text-base text-gray-600 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

function FeaturesSection() {
  return (
    <section
      id="features"
      className="w-full py-20 md:py-28 bg-gradient-to-b from-[#E6F2EB] via-white to-white"
    >
      <div className="max-w-screen-xl mx-auto px-8 md:px-16">
        <div className="text-center mb-16 grid gap-4">
          <span className="inline-block mx-auto font-roboto text-sm font-semibold tracking-widest uppercase text-[#F4B324] bg-amber-50 border border-amber-200 rounded-full px-5 py-1.5">
            Why BrainBank
          </span>
          <h2 className="font-roboto font-bold text-4xl md:text-5xl text-[#0B6E3F] leading-tight">
            Everything you need to
            <br className="hidden md:block" /> excel academically
          </h2>
          <p className="font-roboto text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
            BrainBank brings Holy Name University students together—turning academic support into a rewarding, measurable experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              iconName={feature.iconName}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
