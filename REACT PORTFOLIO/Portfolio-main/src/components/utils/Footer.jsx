import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { HiOutlineMail, HiArrowUp } from "react-icons/hi";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: FaGithub, href: "https://github.com/", label: "GitHub" },
  { icon: FaLinkedin, href: "https://linkedin.com/", label: "LinkedIn" },
  { icon: FaTwitter, href: "https://twitter.com/", label: "Twitter" },
  { icon: HiOutlineMail, href: "mailto:you@example.com", label: "Email" },
];

/**
 * Footer
 * Multi-column footer (brand, links, socials) plus a back-to-top button —
 * a different composition from the sections above it, which are all
 * single-focus (nav, slides, grid, form).
 */
const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#01191d] border-t border-white/10 px-6 pt-14 pb-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-white mb-3">
              &lt;Max /&gt;
            </h3>
            <p className="text-gray-500 text-sm max-w-xs">
              Embedded systems & IoT enthusiast, building the bridge between
              hardware and software.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-500 text-sm hover:text-teal-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-white font-semibold mb-3">Connect</h4>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 rounded-full text-gray-400 hover:text-teal-400 hover:border-teal-500 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
          <p className="text-gray-600 text-xs">
            © {year} Max. All rights reserved.
          </p>

          <button
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            className="flex items-center gap-2 text-xs text-gray-400 hover:text-teal-400 transition-colors"
          >
            Back to top <HiArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
