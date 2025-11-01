import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Moon, Sun, Menu, X } from "lucide-react";

function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Dark mode toggle logic
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <nav className="w-full bg-white text-black dark:bg-black dark:text-white transition-colors duration-300 border-b border-gray-300 dark:border-gray-700">
      <div className="max-w-[1280px] mx-auto flex justify-between items-center px-4 py-3">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <svg
            width="40"
            height="40"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#111" />
                <stop offset="1" stopColor="#444" />
              </linearGradient>
            </defs>
            <path
              d="M100 10 L165 47 L165 123 L100 160 L35 123 L35 47 Z"
              fill="none"
              stroke="url(#g)"
              strokeWidth="10"
              strokeLinejoin="round"
            />
            <path
              d="M70 55 v90 M130 55 v90 M70 100 h60"
              fill="none"
              stroke="url(#g)"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M100 85 v30"
              stroke={darkMode ? "#fff" : "#111"}
              strokeWidth="10"
              strokeLinecap="round"
            />
          </svg>
          <h1 className="text-xl font-bold">My Protfolio</h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 font-semibold items-center">
          <NavLink to="/home" className="hover:text-gray-600 dark:hover:text-gray-300">
            HOME
          </NavLink>
          <NavLink to="/about" className="hover:text-gray-600 dark:hover:text-gray-300">
            ABOUT
          </NavLink>
          <NavLink to="/skills" className="hover:text-gray-600 dark:hover:text-gray-300">
            SKILLS
          </NavLink>
          <NavLink to="/portfolio" className="hover:text-gray-600 dark:hover:text-gray-300">
            PORTFOLIO
          </NavLink>
          <NavLink
            to="/contact"
            className="bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-lg hover:rounded-full transition-all"
          >
            CONTACT US
          </NavLink>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center gap-3 py-4 bg-white text-black dark:bg-black dark:text-white border-t border-gray-200 dark:border-gray-800 transition-all">
          <NavLink to="/home" onClick={() => setMenuOpen(false)}>
            HOME
          </NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>
            ABOUT
          </NavLink>
          <NavLink to="/skills" onClick={() => setMenuOpen(false)}>
            SKILLS
          </NavLink>
          <NavLink to="/portfolio" onClick={() => setMenuOpen(false)}>
            PORTFOLIO
          </NavLink>
          <NavLink
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-lg hover:rounded-full transition-all"
          >
            CONTACT US
          </NavLink>

          {/* Mobile Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="mt-2 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
