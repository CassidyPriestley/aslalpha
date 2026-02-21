import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

export const Nav = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <nav
      className="
        sticky top-0 z-[9999]
        bg-transparent backdrop-blur-md border-b border-white/10
        w-full text-white
        px-6 py-4 flex items-center justify-between shadow-sm
      "
    >
      {/*LEFT */}
      <div className="text-lg font-bold tracking-widest">
        <Link to="/">ASL ALPHA</Link>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8 font-medium">
          <li className="duration-300 hover:scale-105 transition-all">
            <Link to="/asl-learn">Learning Mode</Link>
          </li>
          <li
            className="
              px-5 py-2 rounded-full text-white text-md font-semibold 
              backdrop-blur-md bg-white/10 border border-white/20 shadow-lg 
              hover:bg-purple-700 duration-300 hover:scale-105 transition-all
            "
          >
            <Link to="/asl-game">Game Mode</Link>
          </li>
        </ul>

        {/* BUTTON) */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-2xl focus:outline-none"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <ul
          className="
    absolute top-full left-0 w-full h-screen
    bg-black
    flex flex-col items-center gap-6 py-6 shadow-lg md:hidden z-100
    animate-slide-down
  "
        >
          <li className="hover:text-blue-500 transition">
            <Link to="/asl-learn" onClick={() => setMenuOpen(false)}>
              Learning Mode
            </Link>
          </li>
          <li className="hover:text-blue-500 transition">
            <Link to="/asl-game" onClick={() => setMenuOpen(false)}>
              Game Mode
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
};
