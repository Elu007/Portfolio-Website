import { Link } from "react-router-dom";

import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

const footerLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Skills", path: "/skills" },
  { label: "Projects", path: "/projects" },
  { label: "Experience", path: "/experience" },
  { label: "Contact", path: "/contact" },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sk-elaf-ahmed-bb85b0210/",
    Icon: FaLinkedin,
    hover: "hover:text-[#0A66C2]",
  },
  {
    name: "X",
    href: "https://x.com/SkElafAhmed1",
    Icon: FaXTwitter,
    hover: "hover:text-white",
  },
  {
    name: "GitHub",
    href: "https://github.com/Elu007",
    Icon: FaGithub,
    hover: "hover:text-white",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/ig__sea",
    Icon: FaInstagram,
    hover: "hover:text-[#E4405F]",
  },
];

const Footer = () => {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-emerald-400/15 bg-[#070909]/95 text-zinc-400 backdrop-blur-xl">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-40 w-96 -translate-x-1/2 rounded-full bg-emerald-500/[0.06] blur-[90px]" />

      <div className="relative mx-auto max-w-6xl px-5 py-9 sm:px-8 lg:px-10">

        {/* Main Footer */}
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto_1fr]">

          {/* Column 1: Brand */}
          <div className="flex flex-col items-center gap-3 md:items-start">

            <Link
              to="/"
              className="group flex items-center gap-3"
            >
              <img
                src="/images/footer.png"
                alt="SK Elaf Ahmed Logo"
                className="h-11 w-11 rounded-lg border border-white/10 object-contain shadow-[0_0_12px_rgba(52,211,153,0.10)] transition-all duration-300 group-hover:border-emerald-400/40 group-hover:shadow-[0_0_18px_rgba(52,211,153,0.20)]"
              />

              <div className="font-mono text-sm tracking-tight">
                <p>
                  <span className="font-semibold text-emerald-400">
                    root@
                  </span>
                  <span className="ml-1.5 font-semibold text-zinc-100">
                    SK Elaf Ahmed
                  </span>
                  <span className="ml-1 text-emerald-400">.</span>
                </p>

                <p className="mt-1 text-[10px] tracking-wider text-zinc-500">
                  FULL STACK AI DEVELOPER
                </p>
              </div>
            </Link>

          </div>

          {/* Column 2: Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">

            {footerLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                className="group flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-zinc-500 transition-colors duration-300 hover:text-emerald-300 sm:text-[11px]"
              >
                <span className="text-[9px] text-zinc-700 transition-colors duration-300 group-hover:text-emerald-500">
                  0{index}
                </span>

                <span>{link.label}</span>
              </Link>
            ))}

          </div>

          {/* Column 3: Social Media */}
          <div className="flex flex-col items-center gap-3 md:items-end">

            <p className="font-mono text-[10px] tracking-[0.15em] text-zinc-500">
              CONNECT_WITH_ME
            </p>

            <div className="flex items-center gap-2.5">

              {socialLinks.map(({ name, href, Icon, hover }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${name} profile`}
                  title={name}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/2.5 text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/30 hover:bg-emerald-400/[0.06] hover:shadow-[0_0_14px_rgba(52,211,153,0.10)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/50 ${hover}`}
                >
                  <Icon size={17} />
                </a>
              ))}

            </div>

          </div>

        </div>

        {/* Bottom Divider */}
        <div className="my-7 h-px bg-linear-to-r from-transparent via-emerald-400/20 to-transparent" />

        {/* Copyright Section */}
        <div className="flex flex-col items-center justify-between gap-3 font-mono text-[10px] text-zinc-600 sm:flex-row">

          <p>
            © {new Date().getFullYear()} SK Elaf Ahmed. All rights reserved.
          </p>

          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_7px_rgba(52,211,153,0.8)]" />
            BUILT WITH REACT & PASSION
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;