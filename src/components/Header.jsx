import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  HiOutlineMenuAlt4,
  HiOutlineX,
  HiOutlineSun,
  HiOutlineMoon,
} from "react-icons/hi";
import Logo from "../assets/TestifyLogo.png";
// import { useTheme } from "../Context/ThemeContext.jsx";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate(); // ← useNavigate qo‘shildi

  const navLinks = [
    { name: "Bosh Sahifa", path: "/dashboard" },
    { name: "Testlar", path: "/tests" },
  ];

  const handleLogout = () => {
    // Agar siz token yoki user data localStorage yoki contextda saqlagan bo‘lsangiz:
    localStorage.removeItem("userToken"); // misol
    navigate("/login"); // sign in sahifasiga yo‘naltiradi
  };

  return (
    <header className="bg-white/70 backdrop-blur-xl sticky top-0 z-50 border-b border-gray-50">
      <div className="max-w-[85%] mx-auto px-6 py-5">
        <nav className="flex items-center justify-between">
          <Link to="/dashboard" className="opacity-90 hover:opacity-100 transition-opacity">
            <img src={Logo} alt="logo" className="h-7" />
          </Link>

          <div className="flex items-center gap-6 md:gap-10">
            <ul className="hidden md:flex items-center gap-10 text-[14px] font-medium tracking-wide">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={
                      location.pathname === link.path
                        ? "text-black"
                        : "text-gray-400"
                    }
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="h-4 w-[1px] bg-gray-100 hidden md:block" />

            {/* THEME SWITCH */}
            <button
              // onClick={toggleTheme}
              className="text-gray-400 hover:text-gray-600 transition-colors text-xl"
            >
              {/* {theme === "dark" ? <HiOutlineSun /> : <HiOutlineMoon />} */}
            </button>

            {/* LOGOUT BUTTON */}
            <button
              onClick={handleLogout}
              className="text-gray-400 hover:text-gray-600 transition-colors text-sm font-medium hidden md:block"
            >
              Logout
            </button>

            {/* MOBILE MENU TOGGLE */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-2xl text-gray-400"
            >
              {isMobileMenuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt4 />}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
