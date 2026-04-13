import * as Icons from "lucide-react";

const footerLinks = [
  { label: "Features", route: "#features" },
  { label: "Stats", route: "#stats" },
  { label: "Testimonials", route: "#testimonials" },
  { label: "Contact", route: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const GraduationCap = Icons?.["GraduationCap"] || Icons.HelpCircle;
  const Award = Icons?.["Award"] || Icons.HelpCircle;
  const BookOpen = Icons?.["BookOpen"] || Icons.HelpCircle;
  const Mail = Icons?.["Mail"] || Icons.HelpCircle;

  return (
    <footer
      className="w-full bg-white border-t-2 border-[#E6F2EB] z-40"
      role="contentinfo"
    >
      <div className="max-w-screen-xl mx-auto px-8 md:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 mb-12">
          <div className="flex flex-col gap-4">
            <a
              href="/"
              className="inline-flex items-center gap-2.5 select-none w-fit"
              aria-label="BrainBank Home"
            >
              <div className="w-10 h-10 rounded-full bg-[#0B6E3F] flex items-center justify-center">
                <BookOpen size={20} strokeWidth={2.5} className="text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-[#0B6E3F] font-roboto">
                Brain<span className="text-[#F4B324]">Bank</span>
              </span>
            </a>
            <p className="text-sm text-gray-500 font-roboto leading-relaxed max-w-xs">
              Holy Name University&apos;s official peer tutoring and academic rewards platform. Learn together. Grow together.
            </p>
            <div className="flex items-center gap-2 mt-1">
              <a
                href="/login"
                className="inline-flex items-center justify-center px-5 py-2 rounded-full text-sm font-semibold font-roboto text-[#0B6E3F] border-2 border-[#0B6E3F] bg-transparent transition-all duration-200 hover:bg-[#E6F2EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E3F]"
              >
                Login
              </a>
              <a
                href="/signup"
                className="inline-flex items-center justify-center px-5 py-2 rounded-full text-sm font-semibold font-roboto text-white bg-[#0B6E3F] transition-all duration-200 hover:bg-[#095c34] shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E3F]"
              >
                Sign Up
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#0B6E3F]/50 font-roboto">
              Navigation
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-3">
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.route}
                      className="relative text-sm font-semibold text-gray-600 font-roboto tracking-wide transition-colors duration-200 hover:text-[#0B6E3F] group inline-flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#F4B324] opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#0B6E3F]/50 font-roboto">
              Get in Touch
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:brainbank@hnu.edu"
                className="inline-flex items-center gap-2.5 text-sm text-gray-600 font-roboto font-medium hover:text-[#0B6E3F] transition-colors duration-200"
              >
                <Mail size={15} className="text-[#0B6E3F]/60" />
                brainbank@hnu.edu
              </a>
              <p className="text-sm text-gray-500 font-roboto leading-relaxed">
                For partnership and institutional inquiries, reach our Academic Affairs office.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#E6F2EB] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400 font-roboto text-center sm:text-left">
            &copy; {currentYear} BrainBank &mdash; Holy Name University. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-400 font-roboto flex-wrap justify-center">
            <GraduationCap size={13} className="text-[#0B6E3F]" />
            <span>Peer Tutoring Platform</span>
            <span className="text-[#F4B324]">&#8226;</span>
            <Award size={13} className="text-[#F4B324]" />
            <span>Academic Rewards</span>
            <span className="text-[#F4B324]">&#8226;</span>
            <span>FERPA Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
