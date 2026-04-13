import { useState, useEffect } from "react";
import * as Icons from "lucide-react";

export default function Header({ activePage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { label: "Features", route: "#features" },
    { label: "Stats", route: "#stats" },
    { label: "Testimonials", route: "#testimonials" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (route) => activePage === route;

  const BookOpen = Icons?.["BookOpen"] || Icons.HelpCircle;
  const Star = Icons?.["Star"] || Icons.HelpCircle;
  const X = Icons?.["X"] || Icons.HelpCircle;
  const Menu = Icons?.["Menu"] || Icons.HelpCircle;

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-screen-xl">
      <nav
        className={[
          "rounded-[24px] px-6 py-3 md:px-10 md:py-4 flex items-center justify-between transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg shadow-[#0B6E3F]/8"
            : "bg-white shadow-md",
        ].join(" ")}
      >
        <a
          href="/"
          className="flex items-center gap-2.5 shrink-0 select-none"
          aria-label="BrainBank Home"
        >
          <div className="w-10 h-10 rounded-full bg-[#0B6E3F] flex items-center justify-center shrink-0">
            <BookOpen size={20} strokeWidth={2.5} className="text-white" />
          </div>
          <span className="text-[#0B6E3F] font-bold text-xl tracking-tight font-roboto leading-none">
            Brain<span className="text-[#F4B324]">Bank</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.route}
              className={[
                "text-sm font-semibold font-roboto tracking-wide transition-colors duration-200",
                isActive(link.route)
                  ? "text-[#0B6E3F]"
                  : "text-neutral-600 hover:text-[#0B6E3F]",
              ].join(" ")}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="/login"
            className="relative inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold font-roboto text-[#0B6E3F] border-2 border-[#0B6E3F] bg-transparent overflow-hidden transition-all duration-200 hover:bg-[#E6F2EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E3F] focus-visible:ring-offset-2"
            aria-label="Log in to BrainBank"
          >
            Login
          </a>
          <a
            href="/signup"
            className="relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold font-roboto text-white bg-[#0B6E3F] overflow-hidden transition-all duration-200 hover:bg-[#095c34] shadow-sm hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E3F] focus-visible:ring-offset-2"
            aria-label="Sign up for BrainBank"
          >
            <span>Sign Up</span>
            <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#F4B324]">
              <Star size={9} fill="white" strokeWidth={0} className="text-white" />
            </span>
          </a>
        </div>

        <button
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-full hover:bg-[#E6F2EB] transition-colors duration-200 text-[#0B6E3F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E3F]"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? (
            <X size={20} strokeWidth={2.5} />
          ) : (
            <Menu size={20} strokeWidth={2.5} />
          )}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="mt-2 bg-white rounded-[24px] shadow-md px-6 py-5 flex flex-col gap-4 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.route}
              onClick={() => setMobileMenuOpen(false)}
              className={[
                "text-sm font-semibold font-roboto tracking-wide transition-colors duration-200 py-1",
                isActive(link.route)
                  ? "text-[#0B6E3F]"
                  : "text-neutral-600 hover:text-[#0B6E3F]",
              ].join(" ")}
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 pt-2 border-t border-neutral-100">
            <a
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center px-5 py-3 rounded-full text-sm font-semibold font-roboto text-[#0B6E3F] border-2 border-[#0B6E3F] bg-transparent transition-all duration-200 hover:bg-[#E6F2EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E3F]"
            >
              Login
            </a>
            <a
              href="/signup"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold font-roboto text-white bg-[#0B6E3F] transition-all duration-200 hover:bg-[#095c34] shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E3F]"
            >
              Sign Up
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#F4B324]">
                <Star size={9} fill="white" strokeWidth={0} className="text-white" />
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
