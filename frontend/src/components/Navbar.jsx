import React, { useState, useEffect } from 'react';
import { Menu, X } from "lucide-react";
import { NavLink, Link, useLocation } from "react-router-dom";
import Logo from "../assets/images/logo.png";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isProgrammesPage = location.pathname === "/programmes";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "People", path: "/people" },
    { name: "Programmes", path: "/programmes" },
    { name: "Projects", path: "/projects" },
    { name: "Why India?", path: "/why-india?" },
    { name: "Explore Us", path: "/explore-us" },
    { name: "Work With Us", path: "/work" },
    { name: "Contact", path: "/contact" },
  ];

  // Helper function to handle active link styling
  const activeStyle = ({ isActive }) => {
    if (isProgrammesPage) {
      return `relative shrink-0 whitespace-nowrap transition-all duration-200 hover:text-white ${isActive
        ? "text-white font-bold after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-white"
        : "text-white/58 font-medium"
      }`;
    }

    return `relative shrink-0 whitespace-nowrap transition-all duration-200 hover:text-black ${isActive
      ? "text-black font-bold after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-black"
      : "text-gray-500 font-medium"
    }`;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-500 font-[Arial,sans-serif]">
      <div
        className={`
          flex items-center justify-between transition-all duration-500 ease-in-out
          ${isProgrammesPage
            ? isScrolled
              ? 'mt-5 w-[92%] max-w-7xl rounded-[1.25rem] border border-white/14 bg-white/[0.08] px-5 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl'
              : 'mt-5 w-[92%] max-w-7xl rounded-[1.25rem] border border-white/12 bg-white/[0.055] px-5 py-3.5 shadow-2xl shadow-black/15 backdrop-blur-xl'
            : isScrolled
              ? 'mt-5 w-[92%] max-w-7xl rounded-[1.25rem] border border-black/5 bg-white/82 px-5 py-3 shadow-2xl shadow-black/10 backdrop-blur-xl'
              : 'mt-5 w-[92%] max-w-7xl rounded-[1.25rem] border border-black/5 bg-white/76 px-5 py-3.5 shadow-2xl shadow-black/10 backdrop-blur-xl'
          }
        `}
      >

        {/* Logo */}
        <Link to="/" className="flex items-center flex-shrink-0">
          <div className="flex h-10 w-auto items-center justify-center">
            <img
              src={Logo}
              alt="Logo"
              width={80}
              height={70}
              className={`object-contain ${isProgrammesPage ? "brightness-0 invert" : "brightness-0"}`}
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div
          className={`hidden lg:flex min-w-0 flex-1 items-center text-[11px] uppercase tracking-widest ${
            isProgrammesPage
              ? "mx-6 justify-start gap-7 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              : "mx-6 justify-start gap-7 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          }`}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={activeStyle}
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Action + Hamburger */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <Link to="/workplace/login" className="hidden lg:block">
            <button
              type="button"
              className={`
                px-6 py-3
                rounded-xl
                border-2
                text-xs font-bold uppercase tracking-widest
                transition-all duration-300
                ${isProgrammesPage
                  ? "border-white/45 text-white hover:bg-white hover:text-[#100f17]"
                  : "border-[#2D334A] text-[#2D334A] hover:bg-[#2D334A] hover:text-white"
                }
              `}
            >
              Login
            </button>
          </Link>
          <Link to="/solve4purpose">
            <button
              type="button"
              className="
                hidden lg:block
                bg-[#FF4D4D]
                text-white
                px-4 py-2
                text-[10px] font-bold uppercase tracking-wider
                rounded-lg
                transition-all
                duration-300
                shadow-md
                hover:shadow-[4px_4px_0px_#1E293B]
                hover:-translate-x-0.5
                hover:-translate-y-0.5
                active:translate-x-0
                active:translate-y-0
                active:shadow-md
              "
            >
              SOLVE 4 PURPOSE
            </button>
          </Link>



          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden rounded-full border p-2 transition-all ${
              isProgrammesPage
                ? "border-white/20 text-white hover:bg-white hover:text-[#100f17]"
                : "border-black/10 hover:bg-black hover:text-white"
            }`}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed top-[72px] left-0 right-0 backdrop-blur-xl border-t shadow-xl transition-all duration-300 ${
          isProgrammesPage ? "border-white/10 bg-[#100f17]/86" : "border-black/10 bg-white/95"
        } ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
      >
        <div className={`flex flex-col items-center py-6 gap-5 text-sm uppercase tracking-widest font-medium ${
          isProgrammesPage ? "text-white" : "text-black"
        }`}>
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                isProgrammesPage
                  ? isActive ? "text-white font-bold scale-110" : "text-white/60"
                  : isActive ? "text-black font-bold scale-110" : "text-gray-500"
              }
            >
              {item.name}
            </NavLink>
          ))}

          <Link to="/workplace/login" onClick={() => setIsOpen(false)} className="mt-2 inline-block">
            <button
              type="button"
              className={`
                w-full px-8 py-3
                text-sm font-bold
                rounded-xl
                border-2
                transition-all duration-300
                ${isProgrammesPage
                  ? "border-white/45 text-white hover:bg-white hover:text-[#100f17]"
                  : "border-[#2D334A] text-[#2D334A] hover:bg-[#2D334A] hover:text-white"
                }
              `}
            >
              Login
            </button>
          </Link>
          <Link
            to="/solve4purpose"
            onClick={() => setIsOpen(false)}
            className="mt-3 inline-block"
          >
            <button
              type="button"
              className="
                px-5 py-2
                text-xs font-bold uppercase tracking-wider
                text-white
                bg-black
                rounded-lg
                transition-all duration-300
                shadow-md
                hover:bg-[#FF4D4D]
                hover:shadow-[4px_4px_0px_#1E293B]
                hover:-translate-x-0.5
                hover:-translate-y-0.5
                active:translate-x-0
                active:translate-y-0
                active:shadow-md
              "
            >
              Solve 4 Purpose
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
};
