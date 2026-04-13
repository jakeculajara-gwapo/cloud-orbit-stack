import * as Icons from "lucide-react";

const footerLinks = [
  { label: "Features", route: "#features" },
  { label: "Stats", route: "#stats" },
  { label: "Contact", route: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white px-8 py-8 md:px-16 rounded-t-3xl shadow-md z-40 border-t-2 border-amber-100">
      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-xl font-bold tracking-tight text-emerald-800 font-roboto select-none">
            Brain<span className="text-amber-400">Bank</span>
          </span>
          <p className="text-sm text-gray-500 font-roboto">
            &copy; {currentYear} BrainBank &mdash; Holy Name University. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.route}
                  className="relative text-sm font-semibold text-gray-600 font-roboto tracking-wide transition-colors duration-200 hover:text-amber-500 group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 h-0.5 w-0 bg-amber-400 rounded-full transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="max-w-screen-xl mx-auto mt-6 pt-5 border-t border-amber-100 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-gray-400 font-roboto text-center sm:text-left">
          Empowering peer learning &amp; academic excellence.
        </p>
        <div className="flex items-center gap-1.5 text-xs text-gray-400 font-roboto">
          <Icons.GraduationCap size={13} className="text-emerald-600" />
          <span>Peer Tutoring Platform</span>
          <span className="mx-1 text-amber-300">&#8226;</span>
          <Icons.Award size={13} className="text-amber-400" />
          <span>Academic Rewards</span>
        </div>
      </div>
    </footer>
  );
}
