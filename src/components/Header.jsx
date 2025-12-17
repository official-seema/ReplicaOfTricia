import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import Logo from "../assets/logo.svg";

export default function Header() {
  const menuItems = [
    { label: "Home", to: "/" },
    { label: "About", to: "/About" },
    { label: "Tours", to: "/tours" },
    { label: "Destinations", to: "/destinations" },
    { label: "Blog", to: "/blog" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <header>
      <div className="max-w-7xl mx-auto flex items-center p-5 justify-between">

        {/* LEFT — LOGO AND TAGLINES */}
        <div className="flex flex-col select-none">
          <div className="flex items-center gap-3">
            <img src={Logo} alt="Tricia logo" className="w-10 h-10" />
            <h1 className="text-3xl font-serif font-bold text-teal-800 tracking-wide">
              Tricia
            </h1>
          </div>

          <div className="text-xs text-teal-700 flex gap-4 mt-1">
            <span className="flex items-center gap-1">
              Welcome To Travel Agency ↗
            </span>
            <span className="flex items-center gap-1">
              Award Winning Company ↗
            </span>
          </div>
        </div>

        {/* MIDDLE — NAVIGATION PILL */}
        <nav className="hidden md:flex bg-white shadow-md rounded-full px-6 py-3 gap-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? "bg-green-700 text-white"
                    : "text-teal-800 hover:text-green-700"
                }`
              }
            >
              {item.label} {item.label !== "Contact" && "+"}
            </NavLink>
          ))}
        </nav>

        {/* RIGHT — MOBILE MENU BUTTON */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="bg-green-700 text-white w-12 h-12 rounded-full flex flex-col justify-center items-center gap-6px shadow-lg md:hidden"
        >
          <span className="w-6 h-2px bg-white"></span>
          <span className="w-6 h-2px bg-white"></span>
          <span className="w-6 h-2px bg-white"></span>
        </motion.button>

      </div>
    </header>
  );
}
