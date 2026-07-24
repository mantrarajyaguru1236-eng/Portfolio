import { useEffect, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

// Update this to match your own sections
const navLinks = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

/**
 * Header
 * A sticky pill-shaped navbar with a scroll-progress ring around the logo.
 * Different pattern from a typical navbar: progress is shown visually
 * instead of just highlighting the active link.
 */
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);

      let current = "home";
      navLinks.forEach((link) => {
        const el = document.getElementById(link.id);
        if (el && window.scrollY >= el.offsetTop - 220) {
          current = link.id;
        }
      });
      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const circumference = 2 * Math.PI * 18;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <header className="fixed top-4 left-0 w-full z-50 flex justify-center px-4">
      <div className="flex items-center justify-between gap-6 w-full max-w-3xl bg-[#01191d]/80 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 shadow-lg shadow-black/20">
        {/* Logo with scroll-progress ring */}
        <a
          href="#home"
          className="relative w-11 h-11 flex items-center justify-center shrink-0"
        >
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 44 44">
            <circle
              cx="22"
              cy="22"
              r="18"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
            />
            <circle
              cx="22"
              cy="22"
              r="18"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{ transition: "stroke-dashoffset 120ms linear" }}
            />
          </svg>
          <span className="text-teal-400 font-bold text-sm">MP</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1 text-sm uppercase tracking-wide">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`px-4 py-2 rounded-full transition-colors ${
                  active === link.id
                    ? "bg-teal-500/15 text-teal-400"
                    : "text-gray-300 hover:text-teal-400"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-block px-5 py-2 text-sm rounded-full bg-linear-to-r from-teal-400 to-teal-700 text-white font-medium hover:opacity-80 transition-opacity"
        >
          Let's Talk
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white text-2xl"
          aria-label="Toggle menu"
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="absolute top-16 w-[90%] max-w-3xl bg-[#01191d]/95 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col items-center gap-4 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setIsOpen(false)}
              className={`text-lg ${
                active === link.id ? "text-teal-400" : "text-gray-200"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="px-5 py-2 text-sm rounded-full bg-linear-to-r from-teal-400 to-teal-700 text-white font-medium"
          >
            Let's Talk
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
