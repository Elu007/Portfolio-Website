import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";

const navLinks = [
  {
    to: "/",
    number: "00",
    label: "HOME",
    end: true,
    hover: "hover:text-emerald-300",
    active:
      "text-emerald-300 border-emerald-300/30 shadow-[0_0_16px_rgba(52,211,153,0.12)]",
  },
  {
    to: "/about",
    number: "01",
    label: "ABOUT",
    hover: "hover:text-cyan-300",
    active:
      "text-cyan-300 border-cyan-300/30 shadow-[0_0_16px_rgba(34,211,238,0.12)]",
  },
  {
    to: "/skills",
    number: "02",
    label: "SKILLS",
    hover: "hover:text-blue-300",
    active:
      "text-blue-300 border-blue-300/30 shadow-[0_0_16px_rgba(96,165,250,0.12)]",
  },
  {
    to: "/projects",
    number: "03",
    label: "PROJECTS",
    hover: "hover:text-violet-300",
    active:
      "text-violet-300 border-violet-300/30 shadow-[0_0_16px_rgba(167,139,250,0.12)]",
  },
  {
    to: "/experience",
    number: "04",
    label: "EXPERIENCE",
    hover: "hover:text-amber-300",
    active:
      "text-amber-300 border-amber-300/30 shadow-[0_0_16px_rgba(252,211,77,0.12)]",
  },
];

const baseLinkClasses =
  "group inline-flex items-center gap-2 rounded-md border border-transparent px-2.5 py-2 font-mono text-xs xl:text-sm tracking-[0.12em] text-zinc-400 transition-all duration-300 ease-out hover:border-white/25 hover:bg-white/[0.045] hover:shadow-[0_0_16px_rgba(255,255,255,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40";

const contactClasses =
  "inline-flex items-center justify-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/[0.06] px-4 py-2.5 font-mono text-[10px] tracking-wide text-emerald-300 transition-all duration-300 hover:border-emerald-300/60 hover:bg-emerald-300/10 hover:shadow-[0_0_20px_rgba(52,211,153,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/50";

const NavbarLink = ({ item, mobile = false, onSelect }) => {
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onSelect}
      className={({ isActive }) =>
        [
          baseLinkClasses,
          item.hover,
          mobile ? "w-full justify-between px-4 py-3 text-xs" : "",
          isActive
            ? `border-white/20 bg-white/5 ${item.active}`
            : "",
        ]
          .filter(Boolean)
          .join(" ")
      }
    >
      <span className="text-[9px] opacity-50">{item.number}</span>

      <span>{item.label}</span>
    </NavLink>
  );
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMobileMenu = () => setMenuOpen(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close the menu when Escape is pressed.
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#070909]/75 shadow-[0_8px_30px_rgba(255,255,255,0.025)] backdrop-blur-xl">
      {/* Main Navbar */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo / Brand */}

        <NavLink
          to="/"
          end
          onClick={closeMobileMenu}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <img
            src="/images/SEALogo.gif"
            alt="SK Elaf Ahmed Logo"
            className="h-10 w-10 rounded-md border border-white/10 object-contain shadow-[0_0_12px_rgba(52,211,153,0.12)] transition-all duration-300 group-hover:border-emerald-400/40 group-hover:shadow-[0_0_18px_rgba(52,211,153,0.25)]"
          />

          <span className="font-mono text-sm tracking-tight sm:text-base">
            <span className="font-semibold text-emerald-400">
              root@
            </span>

            <span className="ml-1.5 font-semibold text-zinc-100 transition-colors duration-300 group-hover:text-white">
              SK Elaf Ahmed
            </span>

            <span className="ml-1 font-bold text-emerald-400">
              .
            </span>
          </span>
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-3 lg:flex xl:gap-5">

          <div className="flex items-center gap-1 xl:gap-2">
            {navLinks.map((item) => (
              <NavbarLink key={item.to} item={item} />
            ))}
          </div>

          {/* Contact Button */}
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `${contactClasses} ${isActive
                ? "inline-flex items-center justify-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/6 px-4 py-3 font-mono text-sm tracking-wide text-emerald-300 transition-all duration-300 hover:border-emerald-300/60 hover:bg-emerald-300/10 hover:shadow-[0_0_20px_rgba(52,211,153,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/50"
                : ""
              }`
            }
          >
            <span>Execute_Contact()</span>
            <FiArrowUpRight
              size={13}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/4 text-zinc-300 transition-all duration-300 hover:border-white/30 hover:bg-white/8 hover:text-emerald-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.10)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/50 lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <FiX size={21} /> : <FiMenu size={21} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#080b0b]/95 shadow-[0_18px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl lg:hidden"
        >
          <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">

            <div className="mb-4 flex items-center gap-2 font-mono text-[10px] tracking-widest text-zinc-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              NAVIGATION_MENU
            </div>

            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <NavbarLink
                  key={item.to}
                  item={item}
                  mobile
                  onSelect={closeMobileMenu}
                />
              ))}

              <NavLink
                to="/contact"
                onClick={closeMobileMenu}
                className={`${contactClasses} mt-2 w-full justify-between px-4 py-3 text-xs`}
              >
                <span>Execute_Contact()</span>
                <FiArrowUpRight size={16} />
              </NavLink>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4 font-mono text-[10px] text-zinc-600">
              root@elaf:~# navigation_ready
            </div>

          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;